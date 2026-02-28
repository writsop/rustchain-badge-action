# RustChain Mining Status Badge Action

A GitHub Action that generates live RustChain mining status badges for your README.

## Features

- 🏷️ Generates shields.io-compatible badges
- 📊 Shows real-time wallet balance
- ⛏️ Displays mining status (mining/idle/error)
- 🔄 Updates automatically via GitHub Actions
- 📁 Saves badge data as JSON for custom rendering

## Usage

Add this workflow to `.github/workflows/rustchain-badge.yml`:

```yaml
name: RustChain Badge

on:
  schedule:
    - cron: '0 */6 * * *'  # Update every 6 hours
  workflow_dispatch:

jobs:
  update-badge:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Update RustChain Badge
        uses: writsop/rustchain-badge-action@v1
        with:
          wallet: 'your-wallet-name'
          api-endpoint: 'https://50.28.86.131/api'
          badge-path: 'rustchain-badge.json'
      
      - name: Commit badge
        run: |
          git config --local user.email "action@github.com"
          git config --local user.name "GitHub Action"
          git add rustchain-badge.json
          git diff --quiet && git diff --staged --quiet || git commit -m "Update RustChain badge"
          git push
```

Then add the badge to your README:

```markdown
![RustChain](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/USERNAME/REPO/main/rustchain-badge.json)
```

## Inputs

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `wallet` | Your RustChain wallet address or name | Yes | - |
| `api-endpoint` | RustChain API endpoint | No | `https://50.28.86.131/api` |
| `badge-path` | Path to save badge JSON | No | `rustchain-badge.json` |

## Outputs

| Output | Description |
|--------|-------------|
| `badge-url` | Direct shields.io badge URL |
| `balance` | Current wallet balance in RTC |
| `epoch` | Current mining epoch |
| `status` | Mining status |

## Example Badge

![RustChain](https://img.shields.io/badge/rustchain-1.5%20RTC%20%7C%20mining-brightgreen?logo=rust&logoColor=white)

## License

MIT
