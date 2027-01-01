---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4eb89a7094c2ec402c0e00826d9c4975b049f554db5363d2c47d80c1da5ac3d5
title: Set the Flow Input Values for Jira and Google Sheets Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/add_a_connection_edit_input_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_edit_input_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 410c9ddc90dcd63f5136aef52d5770f116c69900a37985e6e2671bc64a9faa44
description: To finish setting up a Jira or Google Sheets flow, set its input values in Flow Builder so Salesforce knows exactly what data to sync.
products:
  - Cross Cloud
release: "264"
---
# Set the Flow Input Values for Jira and Google Sheets Integrations

To finish setting up a Jira or Google Sheets flow, set its input values in Flow Builder so Salesforce knows exactly what data to sync.

By setting your flow's input values, you control which data syncs between Salesforce and Jira and Google Sheets apps.

1. From the Suites Home page, select **Quick Settings** (gear icon) in the top-right corner.
2. Select **Open Advanced Setup**.
3. In the Quick Find box, search for and select **Flows**, which is in the Process Automation category.
4. From the Flows page, find and open the flow related to your app connection.
5. On the Flow Builder canvas, select the action element for your integration.
    
    - For a Google Sheets flow, select **Add Salesforce Lead Details to Google Sheets**.
    - For a Jira flow, select **Create Jira Issue** or **Update Issue in Jira**.
    
    The element's properties open in the right pane.
6. In the properties pane, go to the Set Input Values section and update the values.
    - For a Google Sheets flow, set the input values for the **Spreadsheet ID**, **Sheet Name**, and **Row Column Range** fields.
    - For a Jira flow, set the input values for the Project and Issue Type fields.
7. Select **Done**.
8. Save your changes.

If the flow is deactivated, turn it on so that your updated values take effect. See [Activate the Flow in Flow Builder](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_activate_flow.htm&release=264.0.0&type=5 "Before you can sync your data between Salesforce Suites and your external apps, activate your flow in Flow Builder.").