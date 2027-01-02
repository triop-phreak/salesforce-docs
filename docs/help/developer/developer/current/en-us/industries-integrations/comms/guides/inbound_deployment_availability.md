---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 666e4eb07d9cdccdd8ce6f9ab754e4c6e8f03183c2700e6b90965e9494e8197b
title: Deployment Availability of TMF Inbound APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/inbound_deployment_availability.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/inbound_deployment_availability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0f41cb897972ae7b79713822016bfffb350c9a3bbc2c245ce821ce2eb5314fa
products:
  - Communications
---
# Deployment Availability of TMF Inbound APIs

The following table provides information on the deployment options for various TMF Inbound APIs, specifying whether they are available in the managed package, on the Salesforce platform, or both.

The table has these columns:

- **TMF Inbound API**: The TM Forum API and version.
- **Available In**: Where the API is available: the managed package, the Salesforce platform, or both.
- **OmniStudio Runtime Context**: The OmniStudio runtime that the API supports when it runs in the managed package. A dash (—) means that the API is available only on the Salesforce platform, so no OmniStudio runtime context applies.


**note:** The OmniStudio Runtime Context column applies only to APIs deployed through the managed package. It specifies which OmniStudio runtime executes the OmniScripts and Integration Procedures associated with the API. For more information about how each runtime resolves Apex classes, see [OmniStudio Runtime Considerations](#omnistudio-runtime-considerations).




| TMF Inbound API| Available In (deployment) | OmniStudio Runtime Context (applies to the managed package deployment only) |
| --- | --- | --- |
| TMF620 v4 Product Catalog | Managed package only | Managed package runtime and standard runtime are both supported |
| TMF621 v5 Trouble Ticket Management | Managed package and Salesforce Platform | For managed package deployment: Managed package runtime only.<br>For Salesforce Platform deployment: Not applicable. OmniStudio runtime doesn't apply. |
| TMF622 v4 Product Ordering | Managed package only | Managed package runtime and standard runtime are both supported |
| TMF622 v5 Product Ordering | Salesforce Platform only | Not applicable. This API doesn't use the managed package runtime. |
| TMF629 v4 Customer Management | Managed package and Salesforce Platform | For managed package deployment: Managed package runtime only.<br>For Salesforce Platform deployment: Not applicable. OmniStudio runtime doesn't apply. |
| TMF632 v5 Party Management | Managed package and Salesforce Platform | For managed package deployment: Managed package runtime only.<br>For Salesforce Platform deployment: Not applicable. OmniStudio runtime doesn't apply. |
| TMF637 v4 Product Inventory | Managed package only | Managed package runtime only |
| TMF637 v5 Product Inventory | Salesforce Platform only | Not applicable. This API doesn't use the managed package runtime. |
| TMF648 v4 Quote Management | Managed package only | Managed package runtime only |
| TMF651 v4 Agreement Management | Managed package and Salesforce Platform | For managed package deployment: Managed package runtime only.<br>For Salesforce Platform deployment: Not applicable. OmniStudio runtime doesn't apply. |
| TMF666 v5 Account Management | Salesforce Platform only | Not applicable. This API doesn't use the managed package runtime. |
| TMF667 v4 Document Management | Managed package and Salesforce Platform | For managed package deployment: Managed package runtime only.<br>For Salesforce Platform deployment: Not applicable. OmniStudio runtime doesn't apply. |
| TMF671 v4 Promotion Management | Salesforce Platform only | Not applicable. This API doesn't use the managed package runtime. |
| TMF679 v5 Product Offering Qualification | Salesforce Platform only | Not applicable. This API doesn't use the managed package runtime. |

## OmniStudio Runtime Considerations

The OmniStudio runtime affects how Apex classes from a managed package are resolved when OmniStudio components, such as OmniScripts and Integration Procedures, run Remote Actions.

- **Managed package runtime**: OmniStudio components run within the managed package context. Apex classes from the managed package can often be referenced without the namespace prefix because the runtime resolves the class automatically.
- **Standard runtime**: OmniStudio components run in the Salesforce core runtime, outside the managed package context. You must reference Apex classes from a managed package by their fully qualified name, including the namespace prefix. For example, use `vlocity_cmt.MyApexClass` instead of `MyApexClass`. If you omit the prefix, the runtime can't resolve the class, and the Remote Action fails with the error `Apex class could not be loaded`.

### What You Need to Do

Update the Remote Action configuration in the OmniStudio component so that it references the correct Apex class, including its namespace. You don't need to modify the Apex class itself. You need to update the configuration that calls it.
For example, if the Apex class is named `MyRemoteAction` and belongs to the `vlocity_cmt` namespace, the configuration must reference: `vlocity_cmt.MyRemoteAction`. The exact namespace and class name depend on your Salesforce org.

Consider for TMF622 API, if the Remote Action is in an Integration Procedure `TMFTMForumCreateProductOrder`, perform the these steps to update it so that you reference Apex class from a managed package by their fully qualified name, including the namespace prefix.

1. Log in to Salesforce.
2. From the **App Launcher**, open **OmniStudio Integration Procedures** and select `TMFTMForumCreateProductOrder`.
3. In the Integration Procedure Designer, find and select the Remote Action element. For example, `TMFCreateProductOrderAPIRA`.
4. In the Properties panel, locate the **Remote Class** field. This field specifies the Apex class that the Remote Action invokes.

   For example, suppose the existing configuration is:  
   **Remote Class**: `TMFOpenAPIProductOrderService`  
   **Remote Method**: `postProductOrder`

   Because the Apex class belongs to the `vlocity_cmt` namespace, update the Remote Class field to `vlocity_cmt.TMFOpenAPIProductOrderService`. Keep the Remote Method unchanged.

5. Save your changes. Activate the updated Integration Procedure version, if required by your designer.
6. Test the Integration Procedure to verify that the Remote Action executes successfully.

**important:** - The namespace and Apex class name in this example are illustrative. Use the actual namespace and class name from your Salesforce org.
- Salesforce recommends adding the namespace to the Remote Class field when the runtime can't load the Apex class. For more information, see [“Apex class could not be loaded” Error in Remote Actions](https://help.salesforce.com/s/articleView?id=000396998&type=1).

## Related Topics

- [Deployment Availability of TMF Outbound APIs](https://developer.salesforce.com/docs/industries/communications/guide/outbound_deployment_availability.md)
- [Industry API Version](https://developer.salesforce.com/docs/industries/communications/guide/industry_api_version.md)
- [TM Forum Conformance and Availability](https://developer.salesforce.com/docs/industries/communications/guide/TMF_compliance.md)
