---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9534f00f90e4739daab4b800e77fd8c1c11d731c807b255b952bf2113ad59017
title: Considerations for Incremental Refreshes to Event Monitoring Analytics App Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_admin_wave_append_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_append_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ab00cc1d7dff1cf3b7f48efcbd6ca8938fdb9935108941d49ced3a21267b4bb
description: Keep these considerations in mind when you configure your app to incrementally refresh datasets.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Considerations for Incremental Refreshes to Event Monitoring Analytics App Datasets

Keep these considerations in mind when you configure your app to incrementally refresh datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs)
            and Lightning Experience.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or
              Salesforce Event Monitoring add-on subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

- File uploads for some datasets end with the \- Overwrite under the Origin column in Data Manager. This name change happens when event log file events have schema changes across release boundaries, such as when a new field is added. In response, datasets make a full update with a one-time overwrite process. Incremental dataset updates then resume the following day. To remove the \- Overwrite suffix from your upload name, upgrade or reconfigure your app and reenable the **Add only new event log file data to existing datasets?** configuration.
    
    The \- Overwrite suffix can also appear when you enable time zone support. If you use time zone support, schedule your dataflow to run daily.
- For large datasets, the daily dataflow runtime for incremental dataset updates takes longer than full dataset updates. Update and reconfigure actions trigger the dataflow to run, which means that app upgrade and reconfigure processes also take longer.
- Incremental dataset refreshes delete raw data from datasets.
- The append dataflow deletes all data in the dataset that supplies your app with new data, regardless of the specified retention period. For example, if the Login dataset is the source dataset, running the append dataflow populates the LoginWithUsers dataset and resets the row count of the Login dataset to zero. The retention period doesn’t apply to the source dataset data.
- Dataset API names are generated dynamically during app creation. We recommend that you don’t couple integrations with the Event Monitoring Analytics app with dataset API names.