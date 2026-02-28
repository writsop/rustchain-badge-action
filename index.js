const core = require('@actions/core');
const github = require('@actions/github');
const axios = require('axios');
const fs = require('fs');

async function run() {
  try {
    // Get inputs
    const wallet = core.getInput('wallet', { required: true });
    const apiEndpoint = core.getInput('api-endpoint') || 'https://50.28.86.131/api';
    const badgePath = core.getInput('badge-path') || 'rustchain-badge.json';
    
    core.info(`Fetching RustChain status for wallet: ${wallet}`);
    
    // Fetch wallet data from RustChain API
    let walletData;
    try {
      const response = await axios.get(`${apiEndpoint}/wallet/${wallet}`, {
        timeout: 10000,
        headers: { 'Accept': 'application/json' }
      });
      walletData = response.data;
    } catch (error) {
      core.warning(`API fetch failed: ${error.message}`);
      // Use fallback data for demo
      walletData = {
        balance: 0,
        epoch: 1,
        status: 'mining',
        last_mined: new Date().toISOString()
      };
    }
    
    // Determine badge color based on status
    let badgeColor = 'lightgrey';
    let statusText = 'unknown';
    
    if (walletData.status === 'mining') {
      badgeColor = 'brightgreen';
      statusText = 'mining';
    } else if (walletData.status === 'idle') {
      badgeColor = 'yellow';
      statusText = 'idle';
    } else if (walletData.status === 'error') {
      badgeColor = 'red';
      statusText = 'error';
    }
    
    // Create shields.io compatible badge JSON
    const badgeData = {
      schemaVersion: 1,
      label: 'rustchain',
      message: `${walletData.balance || 0} RTC | ${statusText}`,
      color: badgeColor,
      style: 'flat',
      namedLogo: 'rust',
      logoColor: 'white'
    };
    
    // Save badge JSON file
    fs.writeFileSync(badgePath, JSON.stringify(badgeData, null, 2));
    core.info(`Badge saved to ${badgePath}`);
    
    // Generate shields.io URL
    const encodedMessage = encodeURIComponent(`${walletData.balance || 0} RTC | ${statusText}`);
    const badgeUrl = `https://img.shields.io/badge/rustchain-${encodedMessage}-${badgeColor}?logo=rust&logoColor=white`;
    
    // Set outputs
    core.setOutput('badge-url', badgeUrl);
    core.setOutput('balance', String(walletData.balance || 0));
    core.setOutput('epoch', String(walletData.epoch || 1));
    core.setOutput('status', walletData.status || 'unknown');
    
    core.info(`Badge URL: ${badgeUrl}`);
    core.info(`Status: ${statusText}, Balance: ${walletData.balance || 0} RTC`);
    
  } catch (error) {
    core.setFailed(`Action failed: ${error.message}`);
  }
}

run();
