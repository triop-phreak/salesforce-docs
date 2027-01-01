---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc391fd1610e40d01c60d7c845ee3e916a9f0e33d17c12aa9f1d36489d561192
title: View Application Test History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_test_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_test_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9521a144b4b307b7494b5e2d6424840f8654b1b2c95f4550cb04ab49f2f4979c
description: The Application Test History page shows all the test results associated with a particular test run. The page shows results only for tests that have been run asynchronously.
products:
  - Salesforce Platform
release: "264"
---
# View Application Test History

The Application Test History page shows all the test results associated with a particular test run. The page shows results only for tests that have been run asynchronously.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <span id="code_test_history__Apex_Code_editions_text"><a name="code_test_history__Apex_Code_editions_text"><!-- --></a><strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong>
                Editions</span></p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Supported Editions for Flow Builder and Licenses
                for Integrated Features</a></p>
          </td>

        </tr>
      </tbody>
    </table>

From Setup, enter Application in the Quick Find box, and select **Application Test History** to view all test run results for your org. Test results are retained for 30 days after they finish running, unless cleared.

The Application Test History page lists the test runs by ID. Click a test run ID to display all the test methods for that test run. You can filter the test methods to show passed, failed, or all test methods for a particular test run.

Click the test class name to view more details about a specific test run.

The status column shows the number of failed and enqueued methods for the test run.