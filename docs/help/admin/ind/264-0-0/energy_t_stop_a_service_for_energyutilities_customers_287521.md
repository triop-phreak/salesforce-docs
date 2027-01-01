---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb136c6b2b5958a613c3d6c7260b140ab0654d5f9c776ab8e6467f302501e74b
title: Stop a Service for Energy & Utilities Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_stop_a_service_for_energyutilities_customers_287521.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_stop_a_service_for_energyutilities_customers_287521.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8fff6128d3f9ed2c9c554544bc6e7da5f92c93c986a20ce1b13ccd987aebc7e
description: Stopping a service for your Energy & Utilities customers is a complex process. You must update multiple systems, inform external partners about the updates, and create and maintain commercial records.
products:
  - Energy and Utilities
release: "264"
---
# Stop a Service for Energy & Utilities Customers

Stopping a service for your Energy & Utilities customers is a complex process. You must update multiple systems, inform external partners about the updates, and create and maintain commercial records.

Using the Energy & Utilities Contact Center Console, you can help your customers move-out of the property to which the utility provides services. The customers, consumer or business accounts, may have multiple service accounts, where each service account may have multiple assets or services attached to it. These assets can be electricity, gas, or water. Select the services and the associated assets that you need to terminate or transfer.

You can stop a service for a customer in these scenarios:

- A customer is moving out of the premises or wants to terminate one or more of the services.
- A customer is moving out of the current premises and moving into a new premises where the utility provides services.

Let's look at each of these scenarios in detail.

## Stop and Terminate Services for Energy & Utilities Customers

When a customer moves out of a premises or wants to terminate one or more services, you can start the move-out process. Capture information such as property details, services to be terminated, close meter readings, and move-out dates. You must also provide an end date for all the assets to be terminated in line with the move-out date.

After all the assets linked to a service account are terminated, the service account is marked as Inactive even if the move-out date is sometime in the future.

When all the assets linked to a consumer or billing account are terminated, the information is synced with the backend billing system. A final bill is generated on the move-out date and the contract is closed. You can send the final bill to the customer shipping address that is captured as part of the consumer and business account details.

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer accounts page, select **Stop Service** from the Actions menu.
3. On the Select Premises page, select the **Premises Address** from where you want to terminate the service.
4. Click **Next**.
5. On the Select Asset page, select at least one service asset that you want to terminate.
6. Click **Next**.
7. On the Move Out Information page:
    
    - Specify the **MoveOut Reason**:
        
        - Leaving Service Territory
        - Signed with Competitor
        - Other
    - Enter the **MoveOut Date**.
8. Click **Next**.
9. On the Pre-Confirm Move Out page, select **Yes** to proceed with the move-out process.
10. Click **Next**.
11. Click **Finish**.

The move-out process for the customer is complete.

## Start Services at New Premises for Energy & Utilities Customers

Moving existing customers to a new premises is a two-step process. You must first stop the service at the current premises and then start the service at the new premises.

Perform all the steps specified in the [Stop and Terminate Services for Energy & Utilities Customers](https://help.salesforce.com/s/articleView?id=ind.energy_t_stop_a_service_for_energyutilities_customers_287521.htm&release=264.0.0&type=5 "Stopping a service for your Energy & Utilities customers is a complex process. You must update multiple systems, inform external partners about the updates, and create and maintain commercial records.") process followed by the [Move-out and Start a Service for an Existing Energy & Utilities Customer from One Premises to Another](https://help.salesforce.com/s/articleView?id=ind.energy_t_start_a_service_for_energyutilities_customers_286952.htm&release=264.0.0&type=5 "Start services for your Energy & Utilities customers, including new and existing customers, and start services when customers change to a new premises.") process. The Start Service process captures the details required to transfer the service and assets to the new premises.