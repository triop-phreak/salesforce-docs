---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3c9a2f2fe0884023e703bcf8a2b62ea074171c124218cdf97554a78dbc2d312
title: Record and Run UI Journeys with Test Script Recorder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_test_script_recorder.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_test_script_recorder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51808719befd1c60d80d2ea66cd87ded40e6bce688bf10e1f637bfe93bdb5723
description: Use Test Script Recorder to capture Salesforce UI journeys as Playwright scripts and run them as single or bulk sessions.
products:
  - Cross Cloud
release: "264"
---
# Record and Run UI Journeys with Test Script Recorder

Use Test Script Recorder to capture Salesforce UI journeys as Playwright scripts and run them as single or bulk sessions.

Before you begin, install these tools and confirm Salesforce org access:

- Visual Studio Code with the **UI Script Recorder** extension
- Node.js v22 or later, Playwright and the Playwright test framework, Playwright browsers, and Salesforce CLI (see the [prerequisites list](https://github.com/forcedotcom/salesforcedx-ui-script-recorder#prerequisites) for required versions)
- A Salesforce CLI org authenticated with `sf org login web --alias alias` (required for MFA, SSO, and Device Activation orgs; requires UI Script Recorder v1.6.1 or later): complete MFA or Device Activation once at login, and the extension generates a one-time login URL per session with no credentials stored. Or use a custom login URL and Salesforce test credentials.
- For bulk runs: a user CSV file with `username` and `password` columns, and one or more data CSV files with columns matching your variable names

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_important.png)

Important Use non-production test accounts and non-sensitive test data. Don't commit credential CSV files to source control.

Test Script Recorder captures your interactions in a Chromium browser as a Playwright test script. After recording, you parameterize values that change between sessions and validate the script with a single run before you use it as a Scale Test workload.

1. In the Visual Studio Code Activity Bar, click **UI Script Recorder** to open the extension sidebar.
2. In the upper-right corner of the sidebar, click **Start UI Recording**, then choose a login method.
    - **Salesforce CLI org**: Select from orgs you've already authenticated with `sf org login web`. No password or MFA prompt is required during recording. Optionally enter a landing path such as `/lightning/o/Account/list`.
    - **Manual URL**: Enter your org's login URL, or leave it blank to default to `https://login.salesforce.com`.
3. Wait for the Chromium browser to open and confirm the recording overlay appears.
    
    If you chose a manual URL, log in with your test credentials and complete any verification step.
4. Complete the business journey you want to capture.
    
    Wait for each page, panel, or dialog to finish loading before acting. Use unique test data that you can identify and clean up after playback.
5. Click **Stop** in the recording overlay.
    
    The Chromium window closes and the recording appears in the extension sidebar. The extension generates a JSON file and a `spec.js` Playwright test script.
6. Expand the recording in the sidebar and open the `spec.js` file. Confirm the actions in the test block match your recorded journey.
7. Parameterize values that change between runs.
    1. In `spec.js`, find an input value you want to vary between sessions.
    2. Above that line, select **Parameterize**, then select **Config Variable**.
    3. Enter a short, descriptive variable name without spaces, such as `accountName`.
8. Validate the script with a single run before attempting a bulk run.
    
    1. In the sidebar, click the Play icon next to the recording, then select **Single Run**.
    2. Enter the test username, password, and a value for each custom variable, then start the playback.
    3. Open **Playback Results** and confirm the status shows **Completed**.
    
    A single run opens a visible browser by default. If the run fails, review **Playback Results** before attempting a bulk run.
9. (Optional) Run a bulk playback after the single run succeeds.
    
    1. Click the Play icon, then select **Bulk Run**.
    2. Select the user CSV file, then select each variable parameter and its corresponding data CSV file.
    3. Enter the number of sessions to run, then start the playback.
    4. Monitor progress in **Playback Results**.
    
    Bulk runs are headless by default. Sessions run in the background without a browser window for each session. When you use Salesforce CLI authentication, each parallel browser process receives its own one-time login URL derived from the same CLI identity, so no additional credentials are required.

Playback results appear in the **Playback Results** panel. To review an earlier run, select **View History** next to the recording in the sidebar. To export an HTML report, open **Playback Results**, select the completed run, and click the HTML export action. Review the report for usernames, screenshots, and other sensitive details before sharing.

**Troubleshooting CLI authentication**

- **Recording doesn't launch with a CLI org**: Confirm you're running UI Script Recorder v1.6.1 or later. In VS Code, go to **Extensions**, find **UI Script Recorder**, and check the version number.
- **CLI session expired**: Re-run `sf org login web --alias alias` and complete any MFA or Device Activation prompt. Then start a new recording session.
- **Org doesn't appear in the CLI org list**: Run `sf org list` in a terminal to confirm the org is authenticated, then refresh the extension sidebar.