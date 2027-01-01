---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfb2b3d29c4f8ce588e5df2e4c8502d59a388937ca86ec1b9ae4f1bc38785caf
title: Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ee5b17dde1a57b36225d1250b02a4771f1abfcb4705939650e725dbdd86f940
description: Case represents a behavior event and can have related Behavior Involvement records.
products:
  - Education
release: "264"
---
# Case

Case represents a behavior event and can have related Behavior Involvement records.

- **[Sample Uses for Case](https://help.salesforce.com/s/articleView?id=sfdo.eda_case.htm&release=264.0.0&type=5)**  
    The Case object is used differently in EDA than it's used in standard Salesforce. It includes two fields that are unique to EDA that help you track behavior events. Category tracks the type of event, such as a code of conduct violation or other type of school violation. Location tracks where the event occurred, such as on campus or off campus.
- **[Configure Case](https://help.salesforce.com/s/articleView?id=sfdo.eda_case.htm&release=264.0.0&type=5)**  
    Keep the Case object up to date.
- **[Create a Case Record for a Behavior Event](https://help.salesforce.com/s/articleView?id=sfdo.eda_case.htm&release=264.0.0&type=5)**  
    Use these steps to create a case record for a behavior event in Education Data Architecture.

## Sample Uses for Case

The Case object is used differently in EDA than it's used in standard Salesforce. It includes two fields that are unique to EDA that help you track behavior events. Category tracks the type of event, such as a code of conduct violation or other type of school violation. Location tracks where the event occurred, such as on campus or off campus.

Let’s look at some possible uses for the Case object.

- University—Track the theft of personal property from a dorm room.
- K-12—Track a bullying incident on a school bus.
- Any educational institution—Track a breach in code of conduct.

## Configure Case

Keep the Case object up to date.

### Keep Up with Case Updates

Consider these updates, depending on which version of

Education Data Architecture

you originally installed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6119e135">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6119e138">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d6119e135 ">1.83</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d6119e138 ">
                  <p>If you're already using Cases, but haven't yet set up a default record type:</p>
                  <ol>
                    <li>Create a default support process for Case. See <a href="https://help.salesforce.com/articleview?id=creating_multiple_business_processes.htm&amp;type=5" target="_blank">Create Multiple Business Processes.</a>
                    </li>

                    <li>Create a default record type for Case, selecting the new process you just
                      created. See <a href="https://help.salesforce.com/articleview?id=creating_record_types.htm&amp;type=5" target="_blank">Create Record Types.</a>
                    </li>

                    <li>Apply the newly created record type to existing Case records.</li>

                    <li>
                      <p>Ensure the appropriate permissions are set for the new record type for all
                        required profiles.</p>
                    </li>

                  </ol>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d6119e135 ">&nbsp;</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d6119e138 ">
                  <p> Also consider these updates: </p>
                  <ul>
                    <li>
                      <p>Manually add the Behavior Involvements and Behavior Responses related lists
                        to your page layouts. For more information, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm" target="_blank">Display a New Custom Object After a Product Release</a>.
                      </p>
                    </li>

                    <li>
                      <p>Manually add the Behavior Management support process and Incident record type
                        to the Case object. See ​​<a href="https://help.salesforce.com/articleview?id=creating_multiple_business_processes.htm&amp;type=5" target="_blank">Create Multiple Business Processes</a>​​ and ​​<a href="https://help.salesforce.com/articleview?id=creating_record_types.htm&amp;type=5" target="_blank">Create Record Types</a>​​.</p>
                    </li>

                  </ul>
                </td>

              </tr>








            </tbody>
          </table>

## Create a Case Record for a Behavior Event

Use these steps to create a case record for a behavior event in Education Data Architecture.

1. Click the **Cases** tab. If you don't see the Cases tab, from the App Launcher, find and select **Cases**, and click **New**.
2. Enter the Occurrence Date, Category, and Status for the behavior event. You don’t have to relate a Case with a particular Contact at this time. You’ll use Behavior Involvement records to relate people to the behavior event (Case) later.
3. Fill in optional fields as needed.
4. Click **Save**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip As a next step, create Behavior Involvement records to track the individual people involved in this behavior event. See [Behavior Involvement](https://help.salesforce.com/s/articleview?id=sfdo.eda_behavior_involvement.htm) .