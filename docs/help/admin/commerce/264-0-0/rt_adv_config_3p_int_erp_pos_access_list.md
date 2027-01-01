---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6debe881988c5e84e82cbf469bff2733d08627fb0a5f537585f046d115758e0f
title: POS Access List–URLs and IP Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_erp_pos_access_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_pos_access_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2949b147eef739228f89b954917156bbc30b234cc168fa0519c72fb335d15e5
description: To enable POS and cloud services to interact with external, third-party services, allowlist specific URLs and IP addresses within the merchant's firewall. Ensure necessary communication for Adyen Payments, Elavon Payments, and other connectors by allowlisting URLs configured on CMS and product or order systems. The in-store IT team handles store firewall and POS app URLs, while the corporate IT team manages backend outbound NAT gateway IPs for connectors.
products:
  - Commerce
release: "264"
---
# POS Access List–URLs and IP Address

To enable POS and cloud services to interact with external, third-party services, allowlist specific URLs and IP addresses within the merchant's firewall. Ensure necessary communication for Adyen Payments, Elavon Payments, and other connectors by allowlisting URLs configured on CMS and product or order systems. The in-store IT team handles store firewall and POS app URLs, while the corporate IT team manages backend outbound NAT gateway IPs for connectors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Although we do not use non-standard ports in the POS app, it is the responsibility of the merchant to ensure that the app can run smoothly without any services being restricted.

## Testing

Point of Sale is among the servers our system connects to, alongside various SDKs used by the Apple iOS app, such as Google, New Relic, etc., each accessing specific endpoints from the store network. To ensure smooth operation, merchants are advised to monitor the network requests made by the POS app within their network access or firewall logs. This allows for the identification and unblocking of any restricted requests. Blocking these connections can lead to a loss of functionality, the extent of which depends on the nature of the blocked service.

## URLs to Add to the Store Firewall Allowlist

Whitelist the listed URLs in the store network firewall. The table lists the specific URLs that merchants must authorize in the in-store network firewall.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Purpose</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">URL(s)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">POS functionality endpoints</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://cloudservices.predictspring.com</li>

                <li>https://analytics.predictspring.com</li>

                <li>https://staging.predictspring.com</li>

                <li>https://staging-analytics.predictspring.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Apple usage</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://apps.itunes.com</li>

                <li>https://app-measurement.com</li>

                <li>https://ssl.google-analytics.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Assets for the POS app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://images.predictspring.com</li>

                <li>https://launchimages.predictspring.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Assets for the POS app - US Cluster (aws-prod21-useast2 / use11)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://launch-images.use11.prod.media.pos.salesforce.com</li>

                <li>https://images.use11.prod.media.pos.salesforce.com</li>

                <li>https://cms-assets.use11.prod.media.pos.salesforce.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Assets for the POS app - EU Cluster (aws-prod16-eunorth1 / en11)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://launch-images.en11.prod.media.pos.salesforce.com</li>

                <li>https://images.en11.prod.media.pos.salesforce.com</li>

                <li>https://cms-assets.en11.prod.media.pos.salesforce.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Assets for the POS app - APAC Cluster (aws-prod4-apsoutheast2 / apse12)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://launch-images.apse12.prod.media.pos.salesforce.com</li>

                <li>https://images.apse12.prod.media.pos.salesforce.com</li>

                <li>https://cms-assets.apse12.prod.media.pos.salesforce.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Apple iOS Application usage</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://gspe35-ssl.ls.apple.com</li>

                <li>https://configuration.apple.com</li>

                <li>https://gspe1-ssl.ls.apple.com </li>

                <li>http://gspe21.ls.apple.com</li>

                <li>https://gsp-ssl.ls.apple.com</li>

                <li>https://gsa.apple.com</li>

                <li>http://mesu.apple.com</li>

                <li>https://init.itunes.apple.com</li>

                <li>http://wu-calculator.apple.com</li>

                <li>https://play.itunes.apple.com</li>

                <li>https://xp.apple.com</li>

                <li>https://gsp64-ssl.ls.apple.com</li>

                <li>https://api-glb-usw2c.smoot.apple.com</li>

                <li>https://iphonesubmissions.apple.com</li>

                <li>https://p35-keyvalyeservice.icloud.com</li>

                <li>https://gateway.icloud.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Google, Firebase, and Google API usage</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://clients6.google.com</li>

                <li>https://realtimesupport.clients6.google.com</li>

                <li>https://0.client-channel.google.com</li>

                <li>https://firebaselogging-pa.googleapis.com</li>

                <li>https://safebrowsing.googleapis.com</li>

                <li>https://crashlyticsreports-pa.googleapis.com</li>

                <li>https://settings.crashlytics.com</li>

                <li>https://api.crashlytics.com</li>

                <li>https://firebase-settings.crashlytics.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Google place auto completion</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://maps.googleapis.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">POS Mobile Monitoring tool</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://mobile-crash.newrelic.com</li>

                <li>https://mobile-collector.newrelic.com</li>

                <li>https://mobile-symbol-upload.newrelic.com</li>

                <li>fastly-mobile-collector.newrelic.com</li>

                <li>mobile-collector.cell.nr-data.net</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store catalog files for offline use</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>*.s3.us-west-2.amazonaws.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tap To Pay Apple</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>pos-device.apple.com</li>

                <li>humb.apple.com</li>

                <li>phonesubmissions.apple.com</li>

                <li>pos-device-cert.apple.com</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

For Apple's enterprise networks, the POS might need access, see [Use Apple products on enterprise networks](https://support.apple.com/en-us/HT210060).

****Adyen Payment Requirements****

If you need to allowlist IP addresses, add Adyen's domains to your firewall's allowlist.

Configure your firewall to allow outgoing HTTPS traffic from the IP addresses of your POS apps and terminals to:

- `*.adyen.com`
- `*.adyenpayments.com`

Allowlisting should be based on the DNS name of these URLs. Your firewall should dynamically check for IP address updates, at least every 60 seconds.

Important: Do not hard-code Adyen's IP addresses, as these can change over time. We do not share a list of our IP addresses publicly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Purpose</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">URL(s)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Adyen test payments gateway</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://ca-test.adyen.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Adyen API endpoint for terminals</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://postfmapi-live.adyen.com </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Adyen test endpoint for terminals</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://postfmapi-test.adyen.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Adyen system endpoints for terminals</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://pos-sync-test-wa.adyen.com</li>

                <li>https://pos-sync-live-wa.adyen.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Adyen Pay by Link and for payments to work from POS app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Base URL in the Adyen payment configuration on the CMS, e.g.,
                https://xxx.adyenpayments.com or https://xxx.adyen.com</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Pay by Link</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Pay by Link URL configured in Adyen payment configuration on the CMS, e.g.,</p>
              <ul>
                <li>https://adyenpayments.com</li>

                <li>https://adyen.com</li>

                <li>https://checkout-live-ap-us.adyen.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tap to Pay</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Tap to Pay URL configured on the CMS, e.g.,</p>
              <ul>
                <li>https://adyenpayments.com</li>

                <li>https://adyen.com</li>

                <li>https://checkout-live-ap-us.adyen.com</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Discovering Adyen terminals in a given store for payments</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Terminal management Base URL configured on the CMS, e.g., https://adyenpayments.com or
              https://adyen.com</td>

          </tr>
        </tbody>
      </table>

****Elavon Payment Requirements****

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Purpose</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">URL(s)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Fusebox Gateway Test URL</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://gatewaydemomoc.elavon.net</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Fusebox Gateway Prod URL</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>https://fuseboxtrant.elavon.net</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Fusebox Gateway Test Sha2 Host Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>sha2.gatewaydemomoc.elavon.net</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">HEM URLs: HEM Test Host Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>termupdateuat.elavon.net</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">HEM URLs: HEM Prod Host Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>termupdate.elavon.net</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Backend NAT Gateway IPs to Whitelist for Salesforce and Third-Party Connectors

Whitelist the listed URLs in the store network firewall. For server-side communication, the following NAT Gateway IP addresses need to be added to the Firewall access list. This is only if the Point of Sale cloud is making an API call to the customer system (e.g., Salesforce OMS, NetSuite, SFTP, etc.).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Environment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">IP Address</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Dev</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>54.186.95.26, 35.85.190.190, 50.204.178.254 (Point of Sale Office)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Staging</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>52.24.108.120, 100.21.93.196, 50.204.178.254 (Point of Sale Office)</li>

                <li>52.40.97.156 and 35.81.250.129</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Production</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>52.40.197.39, 52.27.167.43</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Email IP Address Validation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>If a merchant decides to use the Point of Sale email service to send out emails these
                will be sent from the following two IP addresses:</p>
              <ul>
                <li>54.240.87.185</li>

                <li>54.240.87.186</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

**URLs Configured on CMS that POS App Calls**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Purpose</td><td class="slds-cell-wrap" style="vertical-align:top;">CMS URL Entry</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Initiate alteration flow of a product</td><td class="slds-cell-wrap" style="vertical-align:top;">Module &gt; Design Your Own &gt; AlterationsUrl</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Launch configured URL in web view</td><td class="slds-cell-wrap" style="vertical-align:top;">Deep link &gt; Url</td></tr></tbody></table>

**URLs Configured on Product/Order that POS App calls**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Purpose</td><td class="slds-cell-wrap" style="vertical-align:top;">URL Entry</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Initiate a CYO flow of product in web view</td><td class="slds-cell-wrap" style="vertical-align:top;">Create your own product</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Initiate size guide flow of a product in web view</td><td class="slds-cell-wrap" style="vertical-align:top;">Product size guide</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Initiate BOFIS order tracking flow in web view</td><td class="slds-cell-wrap" style="vertical-align:top;">BOFIS order tracking</td></tr></tbody></table>

## External IP Addresses for Falcon Environment Whitelisting

To allow secure communication between Falcon environments and external systems, merchant must whitelist specific IP addresses from the public proxy.

The list of IP addresses listed here was last updated on September 24, 2025. For the most current IP addresses, always verify using the curl command line option to confirm no changes have occurred.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Environment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">FD</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">FI</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">IP Address</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Dev</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ecom1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">aws-dev4-uswest2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>35.155.36.105/32, 35.83.142.183/32, 52.32.78.14/32, 54.245.122.52/32, 35.84.95.103/32,
                  52.24.25.26/32, 155.226.182.6/32, 155.226.182.5/32, 155.226.182.4/32, 155.226.181.210/32,
                  155.226.181.211/32, 155.226.181.209/32</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Test</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ecom1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">test1-uswest2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>44.241.238.219/32,44.227.113.48/32,52.13.149.59/32,155.226.185.68/32,155.226.185.69/32,155.226.185.70/32,52.43.132.121/32,54.188.5.156/32,54.201.46.38/32</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Stage</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ecom1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">aws-stage1-useast2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>3.12.207.170/32,3.143.130.37/32,3.21.210.118/32,3.140.234.36/32,3.137.27.37/32,18.119.21.140/32</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Prod</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">commerceecom</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">aws-prod21-useast2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>3.143.132.115/32,18.190.120.130/32,3.135.67.6/32,3.136.57.110/32,3.130.91.8/32,18.190.166.58/32</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Prod</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">commerceecom</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">aws-prod16-eunorth1 (EU Cluster)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>13.51.49.12/32,16.170.33.182/32,13.51.138.164/32,13.48.103.142/32,51.21.12.245/32,13.49.122.164/32</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Prod</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">commerceecom</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">aws-prod4-apsoutheast2 (APAC Cluster)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>13.55.253.187/32,3.24.30.250/32,3.24.39.1/32,3.106.175.125/32,3.24.132.176/32,54.79.57.97/32</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

****Curl Commands for Retrieving IP Addresses****

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Environment</td><td class="slds-cell-wrap" style="vertical-align:top;">Curl Command</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Dev</td><td class="slds-cell-wrap" style="vertical-align:top;">curl -s 'https://metisfalcon.sfproxy.security.aws-esvc1-useast2.aws.sfdc.cl/v1/eip?fd=commerceecom&amp;env=dev&amp;service=publicproxy&amp;fi=aws-dev4-uswest2' | jq -r '.eip[].ip'</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Test</td><td class="slds-cell-wrap" style="vertical-align:top;">curl -s 'https://metisfalcon.sfproxy.security.aws-esvc1-useast2.aws.sfdc.cl/v1/eip?fd=ecom1&amp;env=test&amp;service=publicproxy&amp;fi=test1-uswest2' | jq -r '.eip[].ip'</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Stage</td><td class="slds-cell-wrap" style="vertical-align:top;">curl -s 'https://metisfalcon.sfproxy.security.aws-esvc1-useast2.aws.sfdc.cl/v1/eip?fd=ecom1&amp;env=stage&amp;service=publicproxy&amp;fi=aws-stage1-useast2' | jq -r '.eip[].ip'</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Prod</td><td class="slds-cell-wrap" style="vertical-align:top;">curl -s 'https://metisfalcon.sfproxy.security.aws-esvc1-useast2.aws.sfdc.cl/v1/eip?fd=ecom1&amp;env=prod&amp;service=publicproxy&amp;fi=aws-prod21-useast2' | jq -r '.eip[].ip'</td></tr></tbody></table>