import React from 'react';
import { Box, Typography, Card, CardContent, IconButton } from '@mui/material';
import { ChevronLeft as ChevronLeftIcon } from '@mui/icons-material';

const StatusTag = ({ status }) => {
  const isCompleted = status === 'Completed';
  return (
    <Box sx={{ 
      display: 'inline-block',
      border: `1px solid ${isCompleted ? 'success.main' : 'primary.main'}`,
      color: isCompleted ? 'success.main' : 'primary.main',
      backgroundColor: isCompleted ? 'success.light' : 'transparent',
      borderRadius: '2px',
      px: 0.5,
      py: 0.2,
      fontSize: '0.75rem',
      fontWeight: 'bold'
    }}>
      {status}
    </Box>
  );
};

const JobList = ({ jobs, selectedJobId, onJobSelect }) => {
  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'white' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 1.5, borderBottom: '1px solid #e0e0e0' }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Job List</Typography>
        <IconButton size="small" sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 0.2 }}>
          <ChevronLeftIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box sx={{ p: 2, overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }} data-testid="job-list">
        {jobs.length === 0 ? (
          <Typography variant="body2" color="text.secondary" align="center">No jobs found.</Typography>
        ) : jobs.map((job) => {
          const isActive = job.id === selectedJobId;
          return (
            <Card 
              key={job.id} 
              variant="outlined"
              onClick={() => onJobSelect(job.id)}
              data-testid={`job-card-${job.id}`}
              sx={{ 
                borderColor: isActive ? 'primary.main' : '#e0e0e0',
                boxShadow: isActive ? '0 0 0 1px #0a23f5' : 'none',
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: '#f8f9fa'
                }
              }}
            >
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                  {job.type}
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {job.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Job ID: {job.jobId}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1.5 }}>
                  Started: {job.started}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                  <StatusTag status={job.status} />
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto', fontSize: '0.65rem' }}>
                    Runtime ID: {job.runtimeId}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};

export default JobList;
