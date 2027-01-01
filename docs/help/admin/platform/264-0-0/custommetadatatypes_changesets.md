---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e639818204ab1db765cbd1da8c5a70ead3e2f715870767692c091ba0625445bd
title: Deploy Custom Metadata Types and Records to Production Orgs Using Change Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_changesets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_changesets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c173b9ebc01e8db18b5af1876a49869ab3f05a4ec09f030d95c54a51ebde6c23
description: Use change sets to deploy custom metadata types and records from a sandbox to another org. Typically you deploy the change set to a production org.
products:
  - Salesforce Platform
release: "264"
---
# Deploy Custom Metadata Types and Records to Production Orgs Using Change Sets

Use change sets to deploy custom metadata types and records from a sandbox to another org. Typically you deploy the change set to a production org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">You can create, edit, and delete custom metadata type
                records from installed packages in: <strong>Group</strong> and <strong>Professional</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

You can add custom metadata types and records to change sets using the Lightning Platform user interface. From Setup, enter Outbound Change Sets in the Quick Find box, then select **Outbound Change Sets**, click your change set name, and then click **Add**.

#### See Also

- [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm&release=264.0.0&type=5 "You can create your own declarative developer frameworks for internal teams, partners, and customers. Rather than building apps from data, you can build apps that are defined and driven by their own types of metadata. Metadata is the information that describes the configuration of each customer’s organization.")

## Add Custom Metadata Types

1. Select the **Custom Metadata Type** component type.
2. Select the custom metadata type you want to add to your outbound change set.
3. Click **Add to Change Set**.
4. To view the dependent components, such as a custom field or a page layout, click **View/Add Dependencies**.
5. Select the dependent components you want to add.
6. Click **Add to Change Set**.

## Add Custom Metadata Records

1. Select the custom metadata type’s label ​from the available component types, for example, `Threat Tier`. If the type is from a package that you’re extending, use `Threat Tier [vacations]`.
2. Select the records to add.
3. Click **Add to Change Set**.

If you add a record to a change set, its corresponding type is included in the list of dependent components. If you add a type to a change set, its records are not automatically included in the list of dependent components.

For more information on using change sets, see the [Change Set Development Model](https://trailhead.salesforce.com/modules/declarative-change-set-development) module on Trailhead.