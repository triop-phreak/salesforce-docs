---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b5bb10af5afb20810428a345504dfd820dfe685e252056ad35ff42850112ffc
title: Create Channel-Specific Communication Content for Targeted Outreach
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_treatment.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_treatment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a76d68fee11108db586c19180de4ca482c9d06e1d1bde306bca4c63dbb394542
description: After creating an offer, marketing managers can use the Treatment Designer to create tailored content for different delivery channels. Define headings, body text, and call-to-action details to optimize your offer messaging for various customer touchpoints.
products:
  - Marketing
release: "264"
---
# Create Channel-Specific Communication Content for Targeted Outreach

After creating an offer, marketing managers can use the Treatment Designer to create tailored content for different delivery channels. Define headings, body text, and call-to-action details to optimize your offer messaging for various customer touchpoints.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

## Components of Offer Treatment Designer

The Offer Treatment Designer dynamically updates its layout and available fields based on the selected channel type. For example, when you select Email as the channel type, the designer displays email-specific fields relevant to creating an email treatment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24985e70">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24985e73">Function</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Name</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Enter a unique name for the treatment to identify it within the Offer
              Treatments list.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Channel</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">
              <p style="margin-bottom:0;">Select the intended delivery channel.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Output Format</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">
              <p>Select the technical format for the treatment that aligns with your outreach
                platform requirements.</p>
              <p style="margin-bottom:0;">The fields in the Offer Treatment Designer change based on the selected output
                format.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Offer Heading</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Enter the primary headline text that customers see for this offer.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Offer Body</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Provide the detailed description or message content for the offer
              treatment.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Call To Action URL</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Enter the destination web address where customers are directed when they engage
              with the offer.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Call To Action Text</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Enter the text for the button or link that encourages customer
              engagement.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Image URL</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Add the trusted URL of the image your intent to use here, to display the
              content with the offer communication.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Internal/External CMS Folder URL</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Specify the location of assets stored within your internal or external content
              management systems.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">HTML Block</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Add custom HTML code to further personalize your treatment’s
              appearance.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Intent</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Describe the business or strategic intent of this treatment so it matches the
              purpose implied by the offer heading and body.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Tone</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Specify the tone of voice for this treatment—for example, promotional,
              conversational, or formal—so it aligns with how the offer reads in the heading and
              body.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Status</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">View or set where this treatment is in its lifecycle—for example, draft,
              active, or inactive.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Engagement Channel Type</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Select the engagement channel type used to deliver this offer
              treatment.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e70 ">Offer Treatment Code</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d24985e73 ">Specify the unique code for the offer treatment.</td>

          </tr>
        </tbody>
      </table>

## Preview and Manage Treatments

- Add Treatment: Create multiple treatments for a single offer to target different channels or test varied messaging.
- Generate Preview: Generate preview to see a real-time visualization of how the treatment appears to customers.
- Manage Existing Treatments: Use the Offer Treatments panel to switch between, edit, or delete treatments associated with the current offer.

## Next Steps

Review the offer configuration and then, if necessary, initiate an approval workflow. See [Advanced Approvals for Offers](https://help.salesforce.com/s/articleView?id=mktg.offers_setup_approval.htm&release=264.0.0&type=5 "After finalizing an offer and its treatment, the marketing team initiates a review and approval cycle that typically spans multiple departments. This includes teams such as marketing, finance, content, compliance, and legal to ensure regulatory adherence and quality. The review process can also include collaboration with external agencies. To accelerate approval process setup, Offer Management provides a set of preconfigured flow templates. Admins can clone these templates and customize the flow logic to mirror the company’s offer approval stages. To trigger the approval process, the admin can configure a simple automation.").

After your offer treatments are approved, use their values to personalize the messages that you send through email, SMS, push notification, and WhatsApp channels. When you update a treatment later, every message that uses it reflects the change automatically. See [Send Offer Messages from Marketing Cloud Next with Outbound Engagement](https://help.salesforce.com/s/articleView?id=mktg.offers_activation_mc_next.htm&release=264.0.0&type=5 "Marketing managers get communication templates with an offer launch message and a follow-up reminder message for email, SMS, push notification, and WhatsApp channels. After an offer is ready for activation, marketing managers can create an outbound engagement to automate message delivery to offer target audiences.").