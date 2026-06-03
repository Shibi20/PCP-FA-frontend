import { createContext, useContext, useReducer } from 'react';
import { PlacementReducer, initialPlacementState } from '../reducer/PlacementReducer.js';
import * as placementService from '../services/placementService.js';
import * as syncService from '../services/syncService.js';

const PlacementContext = createContext(null);

export const PlacementProvider = ({ children }) => {
  const [state, dispatch] = useReducer(PlacementReducer, initialPlacementState);

  const run = async (callback) => {
    dispatch({ type: 'PLACEMENT_LOADING' });
    try {
      return await callback();
    } catch (error) {
      dispatch({ type: 'PLACEMENT_ERROR', payload: error.response?.data?.message || error.message });
      throw error;
    }
  };

  const loadAnalytics = () =>
    run(async () => {
      const data = await placementService.fetchAnalytics();
      dispatch({ type: 'SET_ANALYTICS', payload: data });
      return data;
    });

  const loadResource = (resource, params) =>
    run(async () => {
      const data = await placementService.fetchResource(resource, params);
      dispatch({ type: 'SET_RESOURCE', payload: { resource, data, params } });
      return data;
    });

  const saveResource = (resource, payload, id) =>
    run(async () => (id ? placementService.updateResource(resource, id, payload) : placementService.createResource(resource, payload)));

  const removeResource = (resource, id) =>
    run(async () => {
      await placementService.deleteResource(resource, id);
      await loadResource(resource);
    });

  const syncDataset = () =>
    run(async () => {
      const result = await syncService.syncDataset();
      dispatch({ type: 'SET_SYNC_RESULT', payload: result });
      await loadAnalytics();
      return result;
    });

  const scheduleInterview = (payload) =>
    run(async () => {
      const result = await placementService.scheduleInterview(payload);
      await loadResource('rounds');
      return result;
    });

  const updateInterviewResult = (id, result) =>
    run(async () => {
      const data = await placementService.updateInterviewResult(id, result);
      await loadResource('rounds');
      return data;
    });

  const loadReportAnalytics = () =>
    run(async () => {
      const [placements, departments, companies] = await Promise.all([
        placementService.fetchPlacementAnalytics(),
        placementService.fetchDepartmentAnalytics(),
        placementService.fetchCompanyAnalytics()
      ]);
      const reports = { placements, departments: departments.departmentStats || [], companies: companies.companyStats || [] };
      dispatch({ type: 'SET_REPORTS', payload: reports });
      return reports;
    });

  return (
    <PlacementContext.Provider value={{ ...state, loadAnalytics, loadResource, saveResource, removeResource, syncDataset, scheduleInterview, updateInterviewResult, loadReportAnalytics }}>
      {children}
    </PlacementContext.Provider>
  );
};

export const usePlacement = () => useContext(PlacementContext);
