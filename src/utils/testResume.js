// Simple test to verify resume file detection
// This can be used to debug the file type detection

const testResumeFile = async () => {
  try {
    const response = await fetch('/resume.pdf');
    const contentType = response.headers.get('content-type');
    const text = await response.text();
    
    console.log('Resume File Test Results:');
    console.log('Content-Type:', contentType);
    console.log('First 100 characters:', text.substring(0, 100));
    console.log('File size:', text.length, 'characters');
    
    // Determine file type
    let fileType = 'unknown';
    if (contentType?.includes('application/pdf')) {
      fileType = 'pdf';
    } else if (text.startsWith('#') || text.includes('markdown') || text.includes('---')) {
      fileType = 'text/markdown';
    } else if (text.includes('PDF') || text.includes('%PDF')) {
      fileType = 'pdf-binary';
    }
    
    console.log('Detected file type:', fileType);
    
    return {
      contentType,
      fileType,
      size: text.length,
      preview: text.substring(0, 200)
    };
  } catch (error) {
    console.error('Error testing resume file:', error);
    return null;
  }
};

// Usage: Call testResumeFile() in browser console to test
export default testResumeFile;