---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a2f6cc323995952fa49fb5bf3be5e150e61b4603991a9dad7d5da53cd78e077
title: Behavior Response
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_behavior_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_behavior_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 708d7b3d5ee0e229454176ec187c9cdb9d885ea61a7f83961595c17502551300
description: Behavior Response helps you track corrective actions and other responses to behavior events.
products:
  - Education
release: "264"
---
# Behavior Response

Behavior Response helps you track corrective actions and other responses to behavior events.

- **[Sample Uses for Behavior Response](https://help.salesforce.com/s/articleView?id=sfdo.eda_behavior_response.htm&release=264.0.0&type=5)**  
    Tracking responses to specific Behavior Involvements, and their statuses, helps ensure that reported behavior events are addressed.
- **[Configure Behavior Response](https://help.salesforce.com/s/articleView?id=sfdo.eda_behavior_response.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of Education Data Architecture you originally installed.
- **[Create a Behavior Response Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_behavior_response.htm&release=264.0.0&type=5)**  
    Create a behavior response record from a behavior involvement record.

## Sample Uses for Behavior Response

Tracking responses to specific Behavior Involvements, and their statuses, helps ensure that reported behavior events are addressed.

- University—Track the referral of an incident involving a student to authorities for a state offense, like a car accident on campus.
- K-12—Track the probation period for a student whose action, for example bullying, goes against the school’s code of conduct.
- Any educational institution—Track the number of a certain type of response (for example, expulsions or probations) or the number of responses that are in progress or have been completed.

## Configure Behavior Response

Consider these updates, depending on which version of Education Data Architecture you originally installed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21676e128">If Installed Before Version</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21676e131">Configuration Task</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d21676e128 ">1.83</td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d21676e131 ">
                <ul>
                  <li>
                    <p>Manually add the Behavior Responses related list to your page layouts. Learn about updating page layouts in <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm" target="_blank">Display a New Custom Object After a Product Release</a>. </p>
                  </li>

                  <li>
                    <p>Configure Case and Behavior Involvement as described in <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_case.htm" target="_blank">Configure Case</a> and <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_behavior_involvement.htm" target="_blank">Configure Behavior Involvement</a>.</p>
                  </li>

                </ul>
              </td>

            </tr>







          </tbody>
        </table>

## Create a Behavior Response Record

Create a behavior response record from a behavior involvement record.

Before you create a Behavior Response record, create a Behavior Involvement record.

1. From the Behavior Involvement record for the behavior event, click **New** in the Behavior Response related list.
2. Enter the Type of response that resulted from the event. Don’t change the Behavior Involvement ID.
3. Fill in optional fields as needed.
4. Click **Save**.

### See Also

[Behavior Involvement](https://help.salesforce.com/s/articleview?id=sfdo.eda_behavior_involvement.htm)