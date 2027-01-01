---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b010839405b1869498373043a85a3cfd4d6325803452b1cdc07162099b7248f
title: Verify Context Definition Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_commercial_excellence_verify_context_definition_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_commercial_excellence_verify_context_definition_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68f648f1a7c03214dfb98961a7551cc38cc6292cc2cd7b13c7c0a0b2e71d2c99
description: Context definitions ensure efficient data mapping at every step of the process. The Convert Record flow uses a custom definition to map field relationships between records.
products:
  - Life Sciences
release: "264"
---
# Verify Context Definition Mapping

Context definitions ensure efficient data mapping at every step of the process. The Convert Record flow uses a custom definition to map field relationships between records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences
              Cloud or Health Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

The Convert Record flow uses the SalesAgreementQuotesConversion context definition to map data between sales agreement and quote records. For example, say that the context definition is configured to map the Product field between the Sales Agreement and Quote objects. When the Convert Record flow runs, the value of the Product field is copied from the source object record (the quote or sales agreement) and prefilled in the flow screen.

You can clone or extend the SalesAgreementQuotesConversion context definition to include additional data in your record conversion processes. If you clone or extend the context definition, make sure that you activate the context definition before you add it to the flow.

To add custom field mappings to the SalesAgreementQuotesConversion context definition, clone it. Add the custom fields to the clone and activate it. Update the context definition reference in the Convert Record flow to the cloned context definition, and then activate the flow.

#### See Also

- [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US)