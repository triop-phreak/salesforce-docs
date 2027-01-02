---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11a41064d642798f99253b13ec3fd5122de8ac75883cfa690186b7e87f16e425
title: Transaction Dispute Management Use Case
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/service-process-usecase-dispute-management.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/service-process-usecase-dispute-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 686cfae447cd04abe676138b068cd16bfe5b50245dfebd96ebde1380da6ce6be
products:
  - Industry Solutions
---

# Transaction Dispute Management Use Case

Transaction dispute management provides a streamlined process for users to capture and submit customer disputes related to financial transactions. You can use the Service Process connect API resource to create all the records related to a transaction dispute.

Transaction dispute management uses a dedicated data model with entities such as [Dispute](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_dispute.htm), mapping base attributes to fields in Dispute data model entities.

**note:** The optional [Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_transaction_dispute_questions.htm&type=5) portion of transaction dispute management isn’t included in this use case.

## Configure Objects, Permissions, and Mulesoft Integration

Before you can create transaction disputes using the Service Process connect API resource, you must create or modify objects, set user permissions, and connect to Mulesoft. Perform these tasks described in the _Financial Services Cloud Administration Guide_:

- [Configure the Dispute Object](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_the_dispute_object.htm&type=5)
- [Assign Transaction Dispute Management Permissions to User](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_transaction_dispute_management_permissions_to_user.htm&type=5)
- [Connect to MuleSoft and Enable Integration](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_connect_to_mulesoft_and_enable_integration.htm&type=5)
- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_an_integration_definition.htm&type=5)
- [Add the Picklist Values Required for a Dispute Request](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_picklist_values.htm&type=5)
- [Create a Transaction Dispute Service Process Definition with the Default Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_transaction_dispute_spd_with_the_default_template.htm&type=5)
- [Activate the Transaction Dispute Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_activate_the_transaction_dispute_service_process.htm&type=5) (skip steps 3 and 4)

These tasks are optional but helpful for viewing Case records in your Salesforce org:

- [Add Related Lists to the Page Layout](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_related_lists_to_the_page_layout.htm&type=5)
- [Add the Case Details Lightning Component to the Case Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_the_case_details_lightning_component_to_the_case_record_page.htm&type=5)

## Review the Dispute Management Objects and Fields

Transaction dispute management uses Dispute and Dispute Item records in addition to the Case and Document Checklist Item records common to all service processes. Setting values for the following fields is required. You can include additional fields.

- [Dispute](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_dispute.htm) object — AccountId, ActualAmount, ApprovedAmount, AssessmentId, Description, DisputeSubtype, DisputeType, DisputedAmount, FinancialAccountId, ReceivedDate, Status
- [Dispute Item](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_disputeitem.htm) object, one record for each disputed transaction — TransactionAmount, TransactionDate, TransactionDescription, TransactionIdentifier
- [Case](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm) object — Subject, Origin, AccountId
- [Document Checklist Item](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_documentchecklistitem.htm) object — No requirements specific to transaction disputes

The TransactionIdentifier value typically references an ID in an external banking system. If you include the Case record’s Type field, setting its value to Dispute is recommended. You can use Document Checklist Item fields to specify documentation such as bank statements or receipts.

## Set Up the Service Process Request Payload

The [Service Process](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-service-process-create.md) POST payload has four top-level properties: `attributes`, `caseInfo`, `documentInfo`, and `svcCatalogItemDefApiName`. For the transaction dispute management process, certain attributes are mapped to specific objects:

- Under the `attributes` property, configure a `dispute_info` property for the [Dispute](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_dispute.htm) record and a `disputed_transactions_info` property for the list of [Dispute Item](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_disputeitem.htm) records.
- Configure `caseInfo` and `documentInfo` as you do for any service process.
- Set `svcCatalogItemDefApiName` to `Dispute_Management`.

Arrange the properties in JSON format as shown in the following example. Within this structure, all attributes are of type Text except for these fields:

- Amount Fields (type Number)

  - disputed_amount
  - transaction_amount
  - actual_amount
  - approved_amount

- Date Fields (type Date)

  - received_date
  - transaction_date



```nolang
{
  "attributes": {
    "data": {
      "dispute_info": {
        "data": {
          "dispute_type": {
            "value": "Consumer Dispute"
          },
          "dispute_subtype": {
            "value": "Undelivered Product or Service"
          },
          "description": {
            "value": "Order from acmemerchant.com not delivered but credit card charged."
          },
          "received_date": {
            "value": "2023-07-14"
          },
          "account_id": {
            "value": "001DI000001o10QYAQ"
          },
          "assessment_id": {
            "value": "0U3DI000000018m0AA"
          },
          "financial_account_id": {
            "value": "a0EDI000000Ce6W2AS"
          },
          "actual_amount": {
            "value": 593.63
          },
          "disputed_amount": {
            "value": 400
          },
          "approved_amount": {
            "value": 100
          },
          "status": {
            "value": "Submitted"
          }
        }
      },
      "disputed_transactions_info": {
        "value": [
          {
            "transaction_date": "2023-01-01",
            "transaction_identifier": "1",
            "transaction_amount": 213.1,
            "transaction_description": "t1"
          },
          {
            "transaction_date": "2023-01-01",
            "transaction_identifier": "2",
            "transaction_amount": 150.94,
            "transaction_description": "t2"
          },
          {
            "transaction_date": "2023-01-01",
            "transaction_identifier": "3",
            "transaction_amount": 199.0,
            "transaction_description": "t3"
          },
          {
            "transaction_date": "2023-01-01",
            "transaction_identifier": "4",
            "transaction_amount": 30.59,
            "transaction_description": "t4"
          }
        ]
      }
    }
  },
  "caseInfo": {
    "data": {
      "Subject": {
        "value": "Julia Green Transaction Dispute Request"
      },
      "Origin": {
        "value": "Phone"
      },
      "AccountId": {
        "value": "001DI000001o10QYAQ"
      }
    }
  },
  "documentInfo": {
    "data": [
      {
        "id": "content document id-1",
        "name": "Julia Green credit card statement"
      },
      {
        "id": "content document id-2",
        "name": "acmemerchant.com receipt"
      }
    ]
  },
  "svcCatalogItemDefApiName": "Dispute_Management"
}

```

## Invoke the Service Process Resource

After you assemble the payload, you’re ready to invoke the [Service Process](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-service-process-create.md) resource using your favorite REST client. This resource creates all the object records related to a transaction dispute record and returns a response like this:



```nolang
{
  "caseId": "500SM000000ecOLYAY",
  "caseNumber": "00001035",
  "svcCatalogRequestId": "946SM00000000CvYAI"
}

```

All records related to the transaction dispute directly or indirectly reference the Case record or the SvcCatalogRequest record.
