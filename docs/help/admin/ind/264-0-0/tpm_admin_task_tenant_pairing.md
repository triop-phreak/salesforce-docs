---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5892d24d65e9d2c8fcecf756e9a0e6ec48a02fabbf81a3531b43a07d4332b06
title: Pair CG Cloud Processing Services with Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_tenant_pairing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_tenant_pairing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33646510b4d5f2c9cf3b63a9551f06e2738e8bcfc4fc259fc25a3c09df910acd
description: When you pair your org with the CG Cloud Processing Services, tenants are created in the CG Cloud Processing Services
products:
  - Consumer Goods
release: "264"
---
# Pair CG Cloud Processing Services with Your Org

When you pair your org with the CG Cloud Processing Services, tenants are created in the CG Cloud Processing Services

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114496e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e68 ">To set up Consumer Goods Cloud Processing Services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e68 ">CGCloud Business Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e68 ">To schedule CG Cloud Processing Services Maintenance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e68 ">CG Cloud Processing Services Register or TPM Processing Service Manager</td>

          </tr>
        </tbody>
      </table>

To use the CG Cloud Processing Services tenant, you require a valid Trade Promotion Management (TPM) license. We deactivate your processing service tenant whenever your TPM license expires. Renew your license within 30 days of its expiration to reactivate your tenant. For information on compliance, see [Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).

## Create a Self-Signed Certificate

Log in to your Consumer Goods Cloud org to create a self-signed certificate. You must create a self-signed certificate before you create a connected app.

1. From Setup, in the Quick Find box, enter Certificate and Key Management, and then select **Certificate and Key Management**.
2. Click **Create Self-Signed Certificate**, and then enter these details.
    
    - Label: CGCloud\_Services
    - Unique Name: CGCloud\_Services
    - Key Size: 2048
3. Select **Exportable Private Key**.
4. Save your changes.

## Register the Processing Service

Use the self-signed certificate to register your processing service.

1. From Setup, in the Quick Find box, enter Processing Services and select it.
2. Register the processing service.
    
    ![Register processing service](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/resources-product/images/cg_processing_service_register.png)
    
    If you already have a certificate, you can use that certificate for registration.

## Replace the Self-Signed Certificate

When your self-signed certificate expires, you receive an email notification. To prevent any disruption to your Consumer Goods Cloud services, replace the expiring certificate with a new one before the expiration date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114496e297">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e297 ">To replace a certificate:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e297 ">CG Cloud Processing Services Register</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Certificate and Key Management, and then select **Certificate and Key Management**.
2. Find the CGCloud\_Services certificate with the approaching expiration date.
3. In the row for that certificate, click **Del**.
4. Click **Create New Certificate**.
5. Enter the certificate details.
    
    - **Label**: CGCloud\_Services
    - **Unique Name**: CGCloud\_Services
6. Click **Save**.
7. From Setup, in the Quick Find box, enter Feature Settings, and then select **Feature Settings**.
8. In the Consumer Goods Cloud section, click **Processing Services**.
9. Register the processing service.
    
    The registration uses the new self-signed certificate you created.
    
    When you add or renew the CGCloud\_Services self-signed certificate, click **Register** again. The registration doesn't update automatically, even if the tenant appears as registered.

## Download the Public Key

Use the Processing Services Pairing App to download the public key to use digital signatures in your connected app.

In Setup, on the Processing Services page, register the Processing Services.

1. From the App Launcher, find and select **Processing Services Pairing App**.
2. Click **Download Certificate**.
    
    The ProcessingServices.crt file is downloaded and valid for 60 minutes.

## Create an External Client App

To authenticate, authorize, and integrate your Salesforce org with Consumer Goods processing services, create an external client app.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. From Setup, in the Quick Find box, enter Apps, and then select **External Client App Manager**.
2. Click **New External Client App**.
3. Enter a name for the app.
4. Enter contact email ID.
5. Select **Enable OAuth Settings**.
6. In Callback URL, enter https://login.salesforce.com/services/oauth/success.If you are using a testing sandbox, use https://test.salesforce.com/services/oauth/success.
7. In Selected OAuth Scopes, select these options:
    
    - **Access the identity URL service  (id, profile, email, address, phone)**
    - **Access unique user identifiers (openid)**
    - **Manage user data via APIs  (api)**
    - **Perform requests at any time  (refresh\_token, offline\_access)**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    If your org uses Liability Accruals, also select **Manage Data Cloud Ingestion API data** (`cdp_ingest_api`) to load accrual data into Data Cloud and **Perform ANSI SQL queries on Data Cloud data** (`cdp_query_api`), to show calculated accruals in promotion P&Ls. If you already created the external client app, add the scopes as described in [Set Up Your Org](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_prepare_org.htm&type=5&language=en_US).
8. From the Flow Enablement section, select **Enable JWT Bearer Flow**.
9. Upload the public key that you downloaded.
    
    If the pairing process isn’t completed within an hour after you download the public key, download another public key and upload it. See [Download a Public Key](https://help.salesforce.com/s/articleView?id=sf.cg_task_admin_use_pairing_app.htm&language=en_US).
10. If selected, deselect all security settings.
11. Click **Create**.
    
    External client app is successfully created.
12. Assign access to user profiles and edit policies.
    1. Click **Policies**, and then click **Edit**.
    2. In the OAuth Policies section, from Permitted Users, select **Admin approved users as pre-authorized**.
    3. Confirm your changes.
    4. Select the required profiles and permission sets.
    5. Save your changes.
13. Copy consumer key.
    
    1. Click **Setting**.
    2. In the OAuth Settings, click **Consumer Key and Secrets**.
    3. Enter the verification code, and click **Verify**.
    4. Copy the consumer key.
    
    You need the consumer key to complete the pairing.

## Complete the Pairing

Complete the pairing in the Processing Services Pairing App and schedule a maintenance slot.

1. In the Processing Services Pairing App, click **Start**.
    1. Enter the consumer key.
    2. For Integration User, select a user who uses the integration endpoint to upload the interfaced data.
    3. For Processing Service User, select users who synchronize data between Hyperforce or GCP and Salesforce.
        
        Only users who have been assigned the CGC Processing Services Register permission set are listed.
2. To schedule a weekly time slot for maintenance activities, enter a day and time.
    
    The day and time are based on your org’s time zone.
3. Click **Connect**.
    
    To establish a Processing Services connection by using a new External Client App, verify that the app is installed and approved in the target org. You must also ensure that the JWT certificate is uploaded and JWT Bearer Flow is enabled. This setup is typically required after a sandbox refresh or a migration from a Connected App. If the connection fails after you update the Consumer Key and save the details, perform the Replace the Self Signed Certificate for Your Connected App task. This task reassociates the tenant with the updated app and certificate only if you previously had a working pairing or the tenant retains a prior connection state.

## Configure User Access

Configure user access to objects for each processing service.

1. From the App Launcher, find and select **Processing Services Pairing App**.
2. Click **Manage Users and Services**, and select the users.
    
    - For Integration User, select a user who uses the integration endpoint to upload interfaced data.
    - For Processing Service User, select users who synchronize data between Hyperforce or GCP and Salesforce.
    
    Assign permission sets for each processing service to at least one user.
3. Click **Next**, and select the required services.
    
    If you started using the Consumer Goods Cloud Trade Promotion Management package before Summer ’24, you can continue to use these (old) permission set assignments for your batch users.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114496e924">Service</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114496e927">Permission Set Required</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Account Plan Calculation Batch</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_AccountPlan_Calculation_Worker</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Assortment - Account Product List Align</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_Product_Assortment_APL_Alignment_Worker</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Calculation Result Export</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_Calculation_Result_Export_RTR</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Data synchronization from/to Salesforce</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_SF_Data_Sync_Worker</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Fund Calculation Batch</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_Funds_Calculation_Worker</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Claim Calculation Batch</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_Payment_Calculation_Worker</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Process Orchestration</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_Batch_User (Profile)</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Promotion Calculation Batch</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_Promotion_Calculation_Worker</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Rate-Based Funding Creation Batch</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_RBF_Calculation_Worker</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Real-Time Reporting</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_Calculation_Result_Export_RTR</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Refresh Product Information Batch</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGCloud_Batch_User (Profile)</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Reorganization Batch</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">
                      <p>CGCloud_Reorganization_Worker</p>
                      <p style="margin-bottom:0;">CGCloud_Refresh_Update_Activation_Service</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Manage CGCloud Processing Services</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CGC Processing Services Register</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Trade Promotion Optimization</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">CRM Analytics Plus User</td>

                  </tr>
                  <tr class="">
                    <td data-label="Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e924 ">Accruals Data Ingestion</td>

                    <td data-label="Permission Set Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d114496e927 ">Accrual Ingestion Process User</td>

                  </tr>
                </tbody>
              </table>
    
    However, we strongly recommend that you assign the TPM Batch User permission set, which is available as additional\_metadata in static resources, new permission sets, and new cgcloud\_standard\_batch\_user profile to your batch users. Remove the old permission sets assignments after you assign the new permission sets.
    
     
    | Service | Permission Set Required |
    | --- | --- |
    | Account Plan Calculation Batch | TPM AccountPlan Calculation Worker |
    | Assortment - Account Product List Align | TPM Product Assortment APL Alignment Worker |
    | Calculation Result Export | TPM Calculation Result Export Worker |
    | Data synchronization from/to Salesforce | TPM SF Data Sync Worker |
    | Fund Calculation Batch | TPM Funds Calculation Worker |
    | Claim Calculation Batch | TPM Claim Calculation Worker |
    | Process Orchestration | TPM Process Orchestration Worker |
    | Promotion Calculation Batch | TPM Promotion Calculation Worker |
    | Rate-Based Funding Creation Batch | TPM RBF Calculation Worker |
    | Real-Time Reporting | TPM Reporting Worker |
    | Refresh Product Information Batch | TPM Refresh Product Info Worker |
    | Reorganization Batch | TPM Reorganization Worker |
    | Manage CGCloud Processing Services | TPM Processing Service Manager |
    | Trade Promotion Optimization | CG Analytics User and CRM Analytics Plus User |
    | Accruals Data Ingestion | Accrual Ingestion Process User |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note To send email notifications, a Processing Services user must have a verified email address.
4. Click **Connect**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)
    
    Important If the username for a selected user is changed, the user is no longer associated with the processing service. To continue to use the processing service, re-pair the relevant users.

## Replace the Self Signed Certificate for Your Connected App

The certificate used for pairing the connected app is valid for one year, and you receive an email 30 days before it expires. You can also check the certificate's expiration date in the Processing Services Pairing app.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important Before you replace the certificate, make sure that all users configured in the connected app are active users.

1. Download a new certificate.
    
    1. From the App Launcher, find and select **Processing Services Pairing App**.
    2. Click ![Down arrow image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/resources-product/images/retail_dropdown_icon.png), and then select **Download Certificate**.
        
        The downloaded certificate is valid for only 60 minutes. Replace the expiring certificate and confirm the replacement within 60 minutes of the download.
    
    The ProcessingServices.crt file is downloaded.
2. Replace the expiring certificate with the new certificate.
    1. From Setup, in the Quick Find box, find and select **App Manager**.
    2. For the app that you want to replace the certificate, click **Edit**.
    3. To upload the new certificate, next to Use digital signatures, click **Choose File**, and then select the certificate that you downloaded.
    4. Save your changes.
3. Confirm the replacement of the certificate.
    1. From the App Launcher, find and select **Processing Services Pairing App**.
    2. Click **Confirm Certificate Replacement**.

## Scheduled Maintenance for CG Cloud Processing Services

For database and service continuity, the CG Cloud Processing Services must go through regular maintenance.

Maintenance window is a period scheduled for every week when the Consumer Goods Cloud team may apply infrastructure updates to the CG Cloud Processing Services.

During the maintenance windows, CG Cloud Processing Services often can be temporarily unavailable. Typically, the CG Cloud Processing Services is unavailable only for a few minutes. We recommend that you select as the maintenance window a period for which you haven’t scheduled any batches and during which less or no user activity is expected.

When CG Cloud Processing Services is unavailable, users who are working with TPM can encounter errors, and any scheduled jobs or batches, including CSV export processes, can fail. These failed jobs don’t cause data inconsistencies but they don’t automatically resume when the maintenance window ends. You must manually trigger those jobs again. However, any subsequent scheduled jobs continue to be processed correctly.

You must also define a maintenance window for sandboxes. However, it’s possible that the production maintenance window is also applicable for sandboxes. Therefore, we recommend aligning your sandbox maintenance window with that of your production org.

### Schedule the Maintenance for CG Cloud Processing Services

You can schedule the maintenance for CG Cloud Processing Services per your convenience.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important Make sure that you don’t have any processes running during of the maintenance.

1. From the App Launcher, find and select **Processing Services Pairing App**.
2. Click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/down_arrow.png), and then select **Schedule maintenance**.
3. Select a day and time.
4. Save your changes.

## Configure Session Settings

Disable the setting that locks sessions to their originating IP address, since Consumer Goods Cloud's processing services use dynamic IP addresses that can otherwise cause errors when you commit and promote changes.

When you create sessions, Consumer Goods Cloud can interact with multiple environments, such as Hyperforce. As a result, IP addresses aren’t static.

To avoid errors when you commit and promote changes, disable the session setting and lock sessions to the IP address that they originated from.

1. From Setup, in the Quick Find box, enter Session Settings, and then select **Session Settings**.
2. Set the Timeout Value to at least **1 hour**.
    
    To keep your processes running smoothly, set a value that keeps your session tokens active for the required time.
3. Deselect **Lock sessions to the IP address from which they originated**.