---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c55edd6e80da71999d09c6662d441982a766f0619bc76426b7b239c015509f4d
title: Set Up Permissions for Einstein for Field Service Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_einstein_gen_ai_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_einstein_gen_ai_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b22457562daf9435738bc329369dacd14fc06fae00d6e08ab58b3a3e0df97a9
description: Get access to Einstein for Field Service Mobile features.
products:
  - Field Service
release: "264"
---
# Set Up Permissions for Einstein for Field Service Mobile

Get access to Einstein for Field Service Mobile features.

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
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
                Editions with the Einstein for Field Service add-on. Also available in <strong>Einstein 1
                  Field Service</strong> Edition.</p>
              <p style="margin-bottom:0;">To purchase the Einstein for Field Service add-on,
                contact your Salesforce account executive. </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Setup for Einstein generative AI is available in Lightning Experience.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features and managed package are available in
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions.
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73398e101">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73398e101 ">To create and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73398e101 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Before you begin, follow the steps in [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Don’t skip the steps for setting up Data 360.

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. In these permission sets, click **Manage Assignments**, and then click **Add Assignments**.
    - **Einstein Field Service User**: Assign this permission set to all Field Service Einstein users, including admin and mobile users.
    - **Prompt Template Manager**: Assign this permission set to users who create and manage prompt templates in [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US).
    - **Prompt Template User**: Assign this permission set to end users who access and run prompt templates.