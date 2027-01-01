---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7604eab0acb0be0eebe51b5f2e2f74423ecefac912ac7a3be5245e444181e8e
title: EmailQueueProcessor Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_emailqueueprocessor_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_emailqueueprocessor_interface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f012e604f5f9e83ac1f5703ffedf82becd8251daff2be2f15b4daac37c46640
description: The EmailQueueProcessor interface handles email operations for a third-party email service, including sending emails and updating the tracking status in Salesforce. You can add additional implementations for different email service providers.
products:
  - Life Sciences
release: "264"
---
# EmailQueueProcessor Interface

The EmailQueueProcessor interface handles email operations for a third-party email service, including sending emails and updating the tracking status in Salesforce. You can add additional implementations for different email service providers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Namespace

lsc4ce

## Typed

Strongly typed

## Signature

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213290e86">Access</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213290e89">Signature</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e86 ">global</td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>void initialize(List&lt;LifeScienceEmail&gt; records);</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e86 ">global</td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>void setParameters(Map&lt;String, Object&gt; params);</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e86 ">global</td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Boolean addMessage(LifeScienceEmail lScEmail);</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e86 ">global</td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Boolean exceededLimits();
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e86 ">global</td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Boolean canExceedLimits(Integer emails);</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e86 ">global</td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>List&lt;String&gt; sendEmail();
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e86 ">global</td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>void cleanUp(List&lt;LifeScienceEmail&gt; records);</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e86 ">global</td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>List&lt;LifeScienceEmail&gt; updateAttemptStatus(List&lt;LifeScienceEmail&gt; emailAttemptsToProcess);</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e86 ">global</td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d213290e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>void finish();</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

## Methods

 
| Method | Description |
| --- | --- |
| initialize(List<LifeScienceEmail> records) | Initializes resources and setup for the third-party email service and prepares to process Life Science Email records. |
| setParameters(Map<String, Object> parameters) | Configures required parameters for the email processor, and stores API credentials, configuration, and connection parameters. |
| addMessage(LifeScienceEmail lScEmail) | Converts a Life Science Email record to the third-party service’s format and validates the email before adding it to the queue. Returns `true` if successful. |
| exceededLimits() | Checks if the current email batch size will exceed limits for the third-party service. Returns `true` if the batch size will exceed limits. |
| canExceedLimits(Integer emails) | Checks if sending the specified number of emails will exceed email sending limits. Returns `true` if sending will exceed limits. |
| sendEmail() | Send the queued emails through the third-party service and return a list of error messages. Returns a null value if the email is sent successfully. |
| cleanUp(List<LifeScienceEmail> emails) | Updates the status of processed Life Science Email records. |
| updateAttemptStatus(List<LifeScienceEmail> emailAttemptsToProcess) | Updates Life Science Email records with the status of email attempts from the third-party service. |
| finish() | Closes the connection to the third-party email service. |

## Example Implementation

See [EmailQueueProcessor Example](https://help.salesforce.com/s/articleView?id=ind.lsc_emailqueueprocessor_example.htm&release=264.0.0&type=5 "This example creates an Apex class that implements the EmailQueueProcessor interface to integrate a third-party email service with Life Sciences Cloud for Customer Engagement.").