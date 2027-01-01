---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a30a57626cf07e961ee09ed321b58fdfa7f176af7a9622db1b99008449c59e4
title: Use Student Insights From Non-Default Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_use_student_insights_non_default_data_space.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_use_student_insights_non_default_data_space.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2b6ed306dfc6b4d90f90a0ebbf42a8f128604a7a74683525f9fab0b77c68f75
description: Student Insights uses data from the default data space in Data 360. To base insights on data in a custom data space instead, map that data space to Student Success in Education Cloud Setup.
products:
  - Education
release: "264"
---
# Use Student Insights From Non-Default Data Space

Student Insights uses data from the default data space in Data 360. To base insights on data in a custom data space instead, map that data space to Student Success in Education Cloud Setup.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138158e43">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138158e46">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d138158e43 ">To use Student Insights from non-default data space:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d138158e46 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p><span>Data 360</span> Admin</p>
              <p>AND</p>
              <p>View Setup &amp; Configuration </p>
              <p>AND </p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Get your Education Cloud org ready to use Data 360 by [setting up Data 360](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_data_cloud_for_education_cloud.htm&language=en_US).
2. From Setup, in the Quick Find box, find and select **Set Up Education Cloud**.
3. Under Set Up the Basics, click **Set Up Data Space Mapping**.
4. Click **New**.
5. Select your data space and for the feature select **Student Success**.
6. Save your changes.