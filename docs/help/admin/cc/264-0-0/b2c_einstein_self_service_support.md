---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a107dd858477ff47681e2f38a2fe4f7216c919813c5dec1a25d1a92c0010d71a
title: B2C Commerce Einstein Status Dashboard Error and Warning Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_self_service_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_self_service_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48fea730b99bfdf0834c9b16c6c49dec79bbd4c0888e285e850d13ccfe4a2f53
description: Match an error or warning on the B2C Commerce Einstein Status Dashboard to the likely cause and the change to make.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Einstein Status Dashboard Error and Warning Messages

Match an error or warning on the B2C Commerce Einstein Status Dashboard to the likely cause and the change to make.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

An error means a critical problem occurred. B2C Commerce Einstein recommendations stay unavailable until you resolve the error. A warning is informational. Einstein recommendations still run, and some warnings require a change.

## Feed Deployment Error Messages

This table lists errors that occur when a catalog or order feed fails to deploy to B2C Commerce Einstein.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.322404371584696%">
          <col style="width:36.6120218579235%">
          <col style="width:36.0655737704918%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194946e57">Error Message</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194946e60">Potential Problem</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194946e63">Potential Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e57 ">Error deploying feed: Catalog</td>

            <td data-label="Potential Problem" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e60 ">
              <ul>
                <li>No catalog found (typically occurs only during status check and not during
                  deployment).</li>

                <li>Missing images (or high percentage [25%+] of missing images).</li>

                <li>Primary category path is missing.</li>

                <li>SKUs are missing from the product catalog, but you use variation groups.</li>

              </ul>
            </td>

            <td data-label="Potential Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e63 ">
              <ul>
                <li>Validate the catalog feed schedule.</li>

                <li>To review the specific problem, in Business Manager, click the App Launcher <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png" alt="App Launcher"></span>, and then select <span class="menucascade"><strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Operations</strong> | <strong class="uicontrol">Job History</strong></span>. Search for job sfcc-cquotient-catalog-feed. The error message
                  can offer additional detail. For additional guidance beyond the error message,
                  submit a Support ticket that includes the specific error message.</li>

                <li>Validate the following:<ul>
                    <li>The catalog is present</li>

                    <li>The percentage of missing images in the catalog is High (greater than 75%
                      of products)</li>

                    <li>If your images don't live in Business Manager, submit a Support ticket
                      with additional detail on how you construct your image paths to request
                      customization for your site.</li>

                    <li>The primary category path is present (where applicable)</li>

                    <li>If your catalog uses variation groups, select <strong class="uicontrol">Variation Group
                        Products</strong> in the <strong class="uicontrol">Einstein Configuration</strong>
                      window.</li>

                  </ul>

                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e57 ">Error deploying feed: Orders</td>

            <td data-label="Potential Problem" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e60 ">No order feed found.</td>

            <td data-label="Potential Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e63 ">
              <ul>
                <li>Validate the order feed schedule.</li>

                <li>Validate the order feed.</li>

                <li>To review the specific problem, in Business Manager, click the App Launcher <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png" alt="App Launcher"></span>, and then select <span class="menucascade"><strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Operations</strong> | <strong class="uicontrol">Job History</strong></span>. Search for job sfcc-cquotient-order-feed. The error message can
                  offer additional detail. For additional guidance beyond the error message,
                  submit a Support ticket that includes the specific error message.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Other Error Messages

This table lists all other errors that appear on the B2C Commerce Einstein Status Dashboard.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194946e219">Error Message</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194946e222">Potential Problem</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194946e225">Potential Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e219 ">No recommendations made.</td>

            <td data-label="Potential Problem" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e222 ">The servedReco activity isn't implemented correctly on your site.</td>

            <td data-label="Potential Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e225 ">Make sure that you implement the servedReco activity correctly on your
              site.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e219 ">Unknown Error. Please contact Support.</td>

            <td data-label="Potential Problem" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e222 ">N/A</td>

            <td data-label="Potential Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e225 ">Contact Salesforce Support.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e219 ">Error communicating to Einstein. Please contact Support.</td>

            <td data-label="Potential Problem" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e222 ">N/A</td>

            <td data-label="Potential Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e225 ">Contact Salesforce Support.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e219 ">Deployment is paused. Please check back.</td>

            <td data-label="Potential Problem" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e222 ">Deployment is paused.</td>

            <td data-label="Potential Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e225 ">Check back.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e219 ">No order feed has been scheduled. This is a requirement for Einstein to run
              successfully. Please schedule your order feed.</td>

            <td data-label="Potential Problem" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e222 ">Automation can't run without an order feed scheduled.</td>

            <td data-label="Potential Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e225 ">Schedule an order feed to run.</td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e219 ">The site is deployed to Einstein but there's an error: Einstein received a
              catalog with less than 50% default categories populated. Please review the data
              quality section.</td>

            <td data-label="Potential Problem" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e222 ">Einstein received a catalog with less than 50% default categories
              populated.</td>

            <td data-label="Potential Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e225 ">
              <ul>
                <li>Update your catalog.</li>

                <li>The feed isn't passing the category structure.</li>

                <li>Variation groups don't have a primary category assigned.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e219 ">The site is deployed to Einstein but there's an error: Einstein received a
              catalog with less than 50% variation products populated. Please review the data
              quality section.</td>

            <td data-label="Potential Problem" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e222 ">Einstein received a catalog with less than 50% variation products
              populated.</td>

            <td data-label="Potential Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d194946e225 ">Update your catalog.</td>

          </tr>
        </tbody>
      </table>

## Warning Messages

This table shows some common B2C Commerce Einstein warning messages. We recommend that you review all warning messages, but not all require action to resolve a problem.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d194946e345">Warning Message</th>
          <th class="slds-cell-wrap" scope="col" id="d194946e348">Potential Problem</th>
          <th class="slds-cell-wrap" scope="col" id="d194946e351">Potential Resolution</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Warning Message" headers="d194946e345">The site is deployed to Einstein but there's a high ratio of recommendations to
            product views in your Storefront.</td>
          <td class="slds-cell-wrap" data-label="Potential Problem" headers="d194946e348">There's an unusual ratio of recommendations to product views.</td>
          <td class="slds-cell-wrap" data-label="Potential Resolution" headers="d194946e351">Make sure that you implement activities correctly on your site on all
            pages.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Warning Message" headers="d194946e345">The site is deployed to Einstein but Einstein isn't receiving any product
            activities from your Storefront.</td>
          <td class="slds-cell-wrap" data-label="Potential Problem" headers="d194946e348">The viewProduct activity isn't implemented correctly on your
            site.</td>
          <td class="slds-cell-wrap" data-label="Potential Resolution" headers="d194946e351">Make sure that you implement the viewProduct activity correctly on your
            site. To learn more about solutions for a missing viewProduct activity, see <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendation_validator.htm&amp;release=264.0.0&amp;type=5" title="Find common B2C Commerce Einstein Recommendation Validator errors on a SiteGenesis or Storefront Reference Architecture (SFRA) storefront, and how to fix them. These repairs don't apply to PWA Kit or Storefront Next storefronts.">Common Recommendation Validator
              Errors</a>.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Warning Message" headers="d194946e345">The site is deployed to Einstein but Einstein isn't receiving any recommendation
            events from your Storefront.</td>
          <td class="slds-cell-wrap" data-label="Potential Problem" headers="d194946e348">The viewReco activity isn't implemented correctly on your site.</td>
          <td class="slds-cell-wrap" data-label="Potential Resolution" headers="d194946e351">Make sure that you implement the viewReco activity correctly on your
            site. To learn more about solutions for a missing viewReco activity, see <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendation_validator.htm&amp;release=264.0.0&amp;type=5" title="Find common B2C Commerce Einstein Recommendation Validator errors on a SiteGenesis or Storefront Reference Architecture (SFRA) storefront, and how to fix them. These repairs don't apply to PWA Kit or Storefront Next storefronts.">Common Recommendation Validator
              Errors</a>.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Warning Message" headers="d194946e345">The site is deployed to Einstein but there's an error: Einstein received a
            catalog with less than 50% primary categories populated. Please review the data quality
            section.</td>
          <td class="slds-cell-wrap" data-label="Potential Problem" headers="d194946e348">Einstein received a catalog with less than 50% primary categories
            populated.</td>
          <td class="slds-cell-wrap" data-label="Potential Resolution" headers="d194946e351">
            <ul>
              <li>Update your catalog.</li>

              <li>The feed isn't passing the category structure.</li>

              <li>Variation groups don't have a primary category assigned.</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Warning Message" headers="d194946e345">The site is deployed to Einstein but there's an error: Einstein received a
            catalog with less than 50% images populated. Please review the data quality
            section.</td>
          <td class="slds-cell-wrap" data-label="Potential Problem" headers="d194946e348">Einstein received a catalog with less than 50% images populated.</td>
          <td class="slds-cell-wrap" data-label="Potential Resolution" headers="d194946e351">Review the data quality section.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Warning Message" headers="d194946e345">Order feed doesn’t contain enough data. Consider scheduling your order feed to
            run at longer intervals.</td>
          <td class="slds-cell-wrap" data-label="Potential Problem" headers="d194946e348">The order feed has few or no orders.</td>
          <td class="slds-cell-wrap" data-label="Potential Resolution" headers="d194946e351">Schedule your order feed to run at longer intervals so that the feed includes
            more data.</td>
        </tr>
      </tbody></table>

## Info Messages

Info is a status on the B2C Commerce Einstein Status Dashboard.

| Info Message | Potential Problem | Potential Resolution |
| --- | --- | --- |
| Deploy to Einstein is in Progress. | Not usually a problem. | For a first-time deployment, wait at least 24 hours before filing a ticket to investigate. |

#### See Also

- [Configure Catalog and Order Feeds for B2C Commerce Einstein Deployment](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_einstein_deployment.htm&release=264.0.0&type=5 "Schedule catalog and order feeds on your production instance so B2C Commerce Einstein can train on your product and order data before you use its features.")
- [Monitor the B2C Commerce Einstein Status Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_monitor_einstein_deployment_status.htm&release=264.0.0&type=5 "Check the status of your catalog and order deployments and verify the quality of your data.")