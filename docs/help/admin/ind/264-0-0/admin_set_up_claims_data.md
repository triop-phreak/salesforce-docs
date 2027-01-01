---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e3ef5814bbf4b6035358f995ac6c0b1f0222560f3946a139f87e22ab6ae04f3
title: Connect to Claims Data (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_set_up_claims_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_set_up_claims_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 532919fbd40589816deb9982136595f8c1f3b6a80efd320589aefedd5a9acc74
description: Set up the connection to your source system so that Health Cloud can pull your organization's claims data into Salesforce external objects.
products:
  - Health
release: "264"
---
# Connect to Claims Data (Managed Package Feature)

Set up the connection to your source system so that Health Cloud can pull your organization's claims data into Salesforce external objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

When you install the Claims data model, Health Cloud sets up an external data connection for you with the typical settings selected. Update those settings to work with your requirements. Health Cloud also creates external data objects for you to connect to your external data source.

1. In Setup, search for **External Objects** and verify that the Claims objects are installed.
    
    You should see five external objects, each one configured to use an external data source called "Claims Data Source."
    
    Claim Header
    
    Contains summary information about the claim, such as the payment amount, specified medications, and billing data.
    
    Claim Line
    
    Represents a line item in a claim record.
    
    Claim Diagnosis
    
    Represents the clinical diagnosis for which the service, equipment, or medication was provided.
    
    Claim Diagnosis Procedure
    
    Represents a clinical procedure for which a provider is submitting a claim.
    
    Claim Provider
    
    Represents information about a provider of a service, equipment, or medication.
2. In Setup, find **External Data Sources** and edit **Claims Data Source**. Replace the example URL and authentication information with the correct information for your claims source system and save your work.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
    
    Important Don’t click **Validate and Sync**.

#### See Also

- [Add an External Data Source](https://help.salesforce.com/articleView?id=platform_connect_add_external_data_source.htm&language=en_US)
- [Health Cloud Developer Guide: Claims Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_claims_data_model.htm)
- [Apex Developer Guide: Apex Connectors](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connector_start.htm)