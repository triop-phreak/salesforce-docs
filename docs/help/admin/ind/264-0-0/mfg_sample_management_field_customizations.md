---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b6a7f13577eb70a866f0d169d55591f77ec40f8b435845d1256bc5937bb1a37
title: Field Customization for Sample Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sample_management_field_customizations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_field_customizations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40ab20544a2e660df399c65f5a896a516f87f801c8eaa54d16243fd70f5a859f
description: To align with specific business processes, admin can define custom picklist values for some of the Sample Management fields.
products:
  - Manufacturing
release: "264"
---
# Field Customization for Sample Management

To align with specific business processes, admin can define custom picklist values for some of the Sample Management fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Category

The Category field determines the structure of custom product requests. Admins must define these values before users create custom products to ensure the system correctly captures specific requirements (e.g., Functional, Packaging, or Compliance).

- The system uses the Category to determine which requirements you want to capture as part of Product requirements (e.g., Functional, Packaging, Compliance). If an admin has not defined Category values, the Custom Product Requirement flow will fail.
- Categories support versioning. When you create a new specification version for a category, the system automatically sets an expiry date on the previous version.

## Stage

The Status and Stage fields on a Sample Request record determine the stages of the Sample Request process. The predefined values in the Status field help you maintain a consistent classification to manage the standard lifecycle of a sample request. You can add custom stages to the lifecycle by adding custom values to the Stage field. Users can use Status for high-level classification (Predefined) and Stage for granular, business-specific tracking. For example, while the Status is "In Progress," the Stage can be "Technical Review" or "R&D Prototype."

Here’s how the Status and Stage fields work together.

- Status: Stores predefined status categories. You can’t add custom values to this field or edit the predefined values. The predefined status values are Draft, In Progress, On Hold, Completed, Cancelled, Approved, and Feedback.
- Stage: Stores specific values for sample requests. You can add custom values to this field to reflect your unique business process.

You define the stages in your sample management lifecycle by adding picklist values for the Stage field on the Sample Request object. Once the stages are defined, you can configure and enable stage management to get complete visibility on your process stages and its progress.

## Other Customizable Fields

To further refine your Sample Management data, you can add custom picklist values to the following fields:

- Delivery Method
- Verification Method
- Risk Level
- Origin
- Priority

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note All dynamic enums must be configured by an administrator in Setup. For detailed instructions on modifying these fields, see [Add Picklist Values.](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)