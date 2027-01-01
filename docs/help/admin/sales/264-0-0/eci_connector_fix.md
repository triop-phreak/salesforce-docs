---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4add2ea49092b906c6f4287179848f2a9b36a2217b3e08a4673ae316881dfb2d
title: Troubleshooting Voice Connector Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eci_connector_fix.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eci_connector_fix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 459234b927c47eb31e219218ff9252c948ce62609f6e1490b780601102eed111
description: Check common issues as you troubleshoot voice connector issues.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Troubleshooting Voice Connector Issues

Check common issues as you troubleshoot voice connector issues.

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
            <p>Available in Einstein Conversation Insights, which is available in <strong>Enterprise</strong>,
              <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Available for an extra cost in
              <strong>Enterprise </strong> Edition for use with more than 10 users
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available with Enablement, which is available for an additional cost in:
            <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
          </td>

        </tr>
      </tbody>
    </table>

For a full list of considerations related to Einstein Conversation Insights, see the [Salesforce Help](https://help.salesforce.com/s/articleView?id=sales.ci_considerations.htm&type=5&language=en_US).

## Feature Enablement and Access Issues

- Verify that the voice connector is enabled in the Voice Connector app and in the Einstein Conversation Insights page in Setup.
- Verify that the Voice Connector Permission and Conversation Insights Integration User are assigned to the Voice Connector Guest User.
- Verify that the Salesforce site is active. You can check that the site exists and is active in the Sites page in Setup.
- Verify that the named credentials are properly authenticated. You can check this from the Named Credentials page in Setup. Check that the Authentication Status field is Authenticated and that the scope is accurate.
- Verify that the Auth. Provider settings are correct. You can check this from the Auth. Providers page in Setup. For Dialpad and RingCentral, make sure the Provider Type is Open ID Connect and these checkboxes are selected.
    - Send Access Token in Header
    - Include Consumer Secret in SOAP API Responses
    - Send client credentials in the header
- To edit voice call records, Sales Dialer or Salesforce Voice permissions are required. This includes the Dialer Outbound permission set for Sales Dialer, or the Salesforce Voice Contact Center Rep or Salesforce Voice Contact Center Admin permission sets for Salesforce Voice.

## VCCall Issues

If the VCCalls aren’t being assigned to a user, verify instructions above for user matching, using the Salesforce user profile compared to the data received from each phone call.

If you’re still encountering VCCall issues, check the VCLog. You can view the log from a VCCall record, under the Related tab, under VCLog. Look for useful debugging information there.

## Error Handling

If users aren’t seeing their calls in Salesforce, you can use the Error Handling tab to identify and try to reprocess the call.

From the Voice Connector app, select the Error Handling tab to access the page. It’s possible to retrieve a list of voice calls by the user within a certain date or retrieve individual calls by the ID.

ECI automatically tries to process calls that weren’t initially processed successfully. For calls created more than a day ago, use the Error Handling tab to retry processing.