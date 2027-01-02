---
product: Exchange
---

# Adding a Scanner for Google Gemini Agent Enterprise Platform

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync agents from Google Gemini Agent Enterprise Platform into
Exchange. Then you can govern the agents and consume them in other applications.

## Before You Begin

Before adding the scanner, verify that you have these prerequisites:

- Exchange Administrator permission

- Vertex AI Viewer permission

- Google Cloud Platform project ID Service acccount email

- Google private key

## Add a Scanner for Google Gemini Enterprise Platform

1.  Verify that you are in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and local time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: <strong>Auto-resolve</strong> or <strong>Ask to review</strong>.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Google</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>Gemini Enterprise Platform</strong>.</p></td></tr><tr><td><p><strong>Service Type</strong></p></td><td><p><strong>Agents</strong> selected by default.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p>Select <strong>Service Account</strong>.</p></td></tr><tr><td><p><strong>GCP Project ID</strong></p></td><td><p>Enter the Google Cloud Platform project ID.</p></td></tr><tr><td><p><strong>Service Account Email</strong></p></td><td><p>Enter the email address.</p></td></tr><tr><td><p><strong>Private Key</strong></p></td><td><p>Enter the private key.</p></td></tr><tr><td><p><strong>Location</strong></p></td><td><p>Select a location.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## See Also

- [Google scanners](google-scanners)

- [Discovering and Cataloging External Assets with Scanners](discovering-and-importing-external-agents)

- [Managing Scanners](managing-scanners)
