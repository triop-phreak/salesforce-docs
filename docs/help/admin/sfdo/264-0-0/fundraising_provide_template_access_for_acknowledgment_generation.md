---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e042d4a8a019d2fc2fd824c3d1ea7e93421b47636e79e4f0844f1864055b7c9
title: Provide Template Access for Acknowledgment Generation in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_provide_template_access_for_acknowledgment_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_provide_template_access_for_acknowledgment_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 406c65e01a96db4f62a9edb45c051066b29b31b36ee12ee7dcd1a3b8694796b4
description: Create a public group to assign users with the permissions and access to generate gift acknowledgments.
products:
  - Nonprofit
release: "264"
---
# Provide Template Access for Acknowledgment Generation in Nonprofit

Create a public group to assign users with the permissions and access to generate gift acknowledgments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6007e42">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d6007e42 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d6007e42 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6007e87">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6007e90">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6007e87 ">To provide access to templates and gift acknowledgment generation:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d6007e90 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

To generate gift acknowledgments and tax receipts, a user must belong to a public group that has access to your templates. Users who aren't part of this group can't see the option to generate gift acknowledgments or receipts. Document generation requires these conditions:

- The user has the DocGen licenses and the DocGen User permission set.
- The user is a member of the public group.
- The public group has access to the DocGen Document Template Library.

1. From Setup, in the Quick Find box, enter Users, and select **Public Groups**.
2. To create a new public group, click **New**.
3. In Label, enter a name. For instance, Gift Acknowledgments & Tax Receipts.
    
    The Group Name field automatically populates from the Label field.
4. In Search, select **Users**.
5. From the Available Members list, select the users who create Gift Acknowledgments and add them to the Selected Members list.
6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
    
    Note In the future, if more users must create gift acknowledgments, give them the DocGen licenses and add them to this public group. If DocGen access is removed from a user, remove the user from this public group. Users who aren't part of this public group can't see the option to generate gift acknowledgments or receipts.

Grant the public group access to your templates to finish setting up acknowledgment generation. To grant the group access to the DocGen Document Template Library, complete [Add Gift Acknowledgment and Tax Receipt Templates](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_gift_acknowledgment_and_tax_receipt_templates.htm&release=264.0.0&type=5 "Add gift acknowledgment and tax receipt templates to generate your gift receipt letters.").