---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b20585fdd2bfd4b9cab90c95f14640daa764eecf9299dfd506505edccd096ccd
title: Map Responses to Email Summary Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/work_summaries_map_email_outputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.work_summaries_map_email_outputs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bea9b9f39d838567d06ed4a40c74beadad584ffcfbd544f164aa606965d58c8d
description: To store Einstein’s responses, map them to fields on the EmailMessage and Case objects.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Map Responses to Email Summary Fields

To store Einstein’s responses, map them to fields on the EmailMessage and Case objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78494e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78494e55 ">To store summaries in object fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78494e55 ">
              <p>Edit on records</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Map Responses to Salesforce Fields, in the Work Summaries Setup page, select **Edit**.
2. For the Individual Email Summary and Combined Summary, select the EmailMessage and Case fields where you want to map each output. To ensure that fields can hold the entire summary, we recommend mapping summaries to fields with a long text format. If the field you choose is too short for a summary, the summary might get truncated. Each field must have a different name.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_warning.png)
    
    Warning We don't recommend changing the field mappings after you set them up. If a field mapping is updated, new summaries are stored in the new field you specify, while the content from the previous field isn't shown on the summaries page.
3. Click **Save**.
    
    Email summaries are intended to be viewed within the component. If you want to view the summaries through the mapped fields on a record page, refresh the page first.
    
    Note that triggers like Flow and Apex are not fired when Email summaries are generated. This behavior may vary from other Work Summaries features.