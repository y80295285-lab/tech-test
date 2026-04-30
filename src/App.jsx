import React, { useState, useRef } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import JobList from './components/JobList';
import JobDetails from './components/JobDetails';
import StepDetails from './components/StepDetails';

const initialJobs = [
  {
    id: '1',
    type: 'Job Type A',
    name: 'Job Name for Sample A',
    jobId: 'Job ID for Sample 01',
    started: '4/3/2026, 4:49:05 PM',
    status: 'Running',
    runtimeId: 'sample-12345-sample-12345',
    steps: [
      { id: 1, title: 'Upload', status: 'pending', description: "Upload files to the first step's input directory of this run.", buttonText: 'Upload', fileName: null },
      { id: 2, title: 'Rename File', status: 'pending', description: 'Rename the file as needed.', buttonText: 'Rename', fileName: null },
      { id: 3, title: 'Send Approval Notification', status: 'pending', description: 'An approval notification will be sent out.', buttonText: 'Send' },
      { id: 4, title: 'Wait For Review', status: 'pending', description: 'Waiting for review.', buttonText: 'Signal' }
    ]
  },
  {
    id: '2',
    type: 'Job Type B',
    name: 'Job Name for Sample B',
    jobId: 'Job ID for Sample 02',
    started: '3/31/2026, 12:56:11 PM',
    status: 'Completed',
    runtimeId: 'abcde-12345-abcde-12345',
    steps: [
      { id: 1, title: 'Upload', status: 'completed', description: "Upload files to the first step's input directory of this run.", buttonText: 'Upload', fileName: 'sample_file.csv' },
      { id: 2, title: 'Rename File', status: 'completed', description: 'Rename the file as needed.', buttonText: 'Rename', fileName: 'renamed_sample_file.csv' },
    ]
  }
];

function App() {
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));

  const [jobs, setJobs] = useState(initialJobs);
  const [selectedJobId, setSelectedJobId] = useState('1');
  const [selectedStepId, setSelectedStepId] = useState(1);
  const [filters, setFilters] = useState({ type: 'All', status: 'All' });

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleJobSelect = (id) => {
    setSelectedJobId(id);
    setSelectedStepId(1);
  };

  // Upload Functionality
  const handleFileUpload = (jobId, stepId, file) => {
    setJobs(prevJobs => prevJobs.map(job => {
      if (job.id === jobId) {
        const updatedSteps = job.steps.map(step => {
          if (step.id === stepId) {
            return { ...step, status: 'completed', fileName: file.name };
          }
          // Make the next step ready (Rename File)
          if (step.id === 2 && stepId === 1) {
            return { ...step, fileName: file.name };
          }
          return step;
        });
        
        // Update Job Status if all steps are completed
        const allCompleted = updatedSteps.every(s => s.status === 'completed');
        return { ...job, steps: updatedSteps, status: allCompleted ? 'Completed' : 'Running' };
      }
      return job;
    }));
  };

  // Rename Functionality
  const handleRenameFile = (jobId, stepId, newName) => {
    setJobs(prevJobs => prevJobs.map(job => {
      if (job.id === jobId) {
        const updatedSteps = job.steps.map(step => {
          if (step.id === stepId) {
            return { ...step, status: 'completed', fileName: newName };
          }
          return step;
        });
        const allCompleted = updatedSteps.every(s => s.status === 'completed');
        return { ...job, steps: updatedSteps, status: allCompleted ? 'Completed' : 'Running' };
      }
      return job;
    }));
  };

  const filteredJobs = jobs.filter(job => {
    const typeMatch = filters.type === 'All' || job.type === filters.type;
    const statusMatch = filters.status === 'All' || job.status === filters.status;
    return typeMatch && statusMatch;
  });

  const selectedJob = jobs.find(j => j.id === selectedJobId) || jobs[0];
  const selectedStep = selectedJob?.steps.find(s => s.id === selectedStepId) || selectedJob?.steps[0];

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Header />
      <FilterBar filters={filters} onFilterChange={handleFilterChange} />
      
      <Box sx={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: isMobile ? 'column' : 'row',
        overflow: isMobile ? 'auto' : 'hidden', 
        backgroundColor: 'background.default' 
      }}>
        <Box sx={{ 
          width: isMobile ? '100%' : '320px', 
          minWidth: isMobile ? '100%' : '320px', 
          borderRight: isMobile ? 'none' : '1px solid #e0e0e0', 
          borderBottom: isMobile ? '1px solid #e0e0e0' : 'none',
          display: 'flex', 
          flexDirection: 'column',
          height: isMobile ? 'auto' : '100%'
        }}>
          <JobList 
            jobs={filteredJobs} 
            selectedJobId={selectedJobId} 
            onJobSelect={handleJobSelect} 
          />
        </Box>

        <Box sx={{ 
          width: isMobile ? '100%' : '360px', 
          minWidth: isMobile ? '100%' : '360px', 
          borderRight: isMobile ? 'none' : '1px solid #e0e0e0', 
          borderBottom: isMobile ? '1px solid #e0e0e0' : 'none',
          display: 'flex', 
          flexDirection: 'column', 
          backgroundColor: '#f9fafb',
          height: isMobile ? 'auto' : '100%'
        }}>
          {selectedJob && (
            <JobDetails 
              job={selectedJob} 
              selectedStepId={selectedStepId}
              onStepSelect={setSelectedStepId}
              onFileUpload={handleFileUpload}
              onRenameFile={handleRenameFile}
            />
          )}
        </Box>

        <Box sx={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          minWidth: 0, 
          backgroundColor: '#f9fafb',
          height: isMobile ? 'auto' : '100%',
          minHeight: isMobile ? '400px' : 'auto'
        }}>
          {selectedStep && <StepDetails step={selectedStep} />}
        </Box>
      </Box>
    </Box>
  );
}

export default App;
