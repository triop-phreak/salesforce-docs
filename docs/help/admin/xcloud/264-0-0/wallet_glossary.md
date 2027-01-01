---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a93d8514a3a40ba5ddd055d5bcb77492a1d4c81433fe6b466f658560febb124
title: Digital Wallet Glossary of Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_glossary.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_glossary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 150dbf54b0064818dfcb23da59d291cba433663834ba5adfc5ea359f037ac2fe
description: Review Digital Wallet’s key terms to help you understand your consumption data in Digital Wallet’s interface.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Digital Wallet Glossary of Terms

Review Digital Wallet’s key terms to help you understand your consumption data in Digital Wallet’s interface.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17799e36">Term</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17799e39">Definition</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Aggregation Type</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">An aggregation type is the generic term for the method or formula used to amass
            and draw down your usage of a consumption-based product (see SUM and MAX).</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Capacity</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Capacity is an increment of usage on a consumption card containing Digital
            Wallet-enabled products that allow you to store data or files. With products that
            offer capacity, your org can purchase an amount of usage space (typically MBs or GBs
            of data) for a Digital Wallet card that you can’t exceed within a set time period. To
            avoid overages, your org can delete data or files to free up more capacity. Digital
            Wallet uses the MAX aggregation type to tabulate capacity consumption.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Card</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">In Digital Wallet, a card is a container for a group of usage types and their
            entitlements on your homepage.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Consumption-Based Products</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Consumption-based (or usage-based) products are ones that allow you to purchase
            increments of usage (such as GBs of data storage) rather than allowing you to purchase
            access to the product for a set number of users.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Credit</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Credits are increments of usage your org can purchase for certain Digital
            Wallet-enabled products or services. Credits can be used at any rate throughout a
            designated time period and you can purchase more for a Digital Wallet card that’s
            approaching an overage. Digital Wallet uses the SUM aggregation type to tabulate your
            org's credit consumption.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Custom Tag</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Customer-defined tags that can be managed and applied to various resources. They
            provide a highly granular and personalized approach to organization and business
            needs. The tags are available for use in customer-built reports, enabling tailored
            consumption insights.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Dormant</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">A consumption card is dormant if consumption for the entitlement is being tracked
            on a different consumption card. An entitlement can have only one active buying model
            at a time, which means that any pre-purchased capacity you received through a bundle
            SKU is forfeited. Usage is being tracked on a pre-committed or pay-as-you-go
            consumption card. Data on a dormant card is for historical reference only.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Entitlement</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">In Digital Wallet, your entitlement is the amount of usage your org has purchased
            for a group of usage types offered by a consumption-based product.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">LAST</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">LAST is an aggregation type that records your org's capacity consumption on a
            Digital Wallet consumption card and draws down against that consumption. Digital
            Wallet captures capacity usage several times during the day, then shows the most
            recent snapshot from the end of the previous day as that card's daily usage on the
            consumption card details page. If nothing was reported for that day, the details page
            shows "No data reported for this day."</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Last Processed</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Last Processed is the date/time that Digital Wallet last synced your org’s usage
            data. Time is in your org’s default time zone. Because Digital Wallet syncs data from
            multiple sources, there can be data processing delays in certain situations. </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">License Type</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Supported license types are user licenses and permission set licenses. See
            Salesforce Help: <a href="https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&amp;language=en_US" target="_blank">Licenses Overview</a> for descriptions.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Licenses Assigned</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">The total number of licenses that a Salesforce admin has assigned to their end
            users, which provides visibility into how many licenses are currently being
            used.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Licenses Provisioned</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">The total number of licenses that a customer is entitled to have and can
            currently be assigned to users. A discrepancy can sometimes occur between the
            provisioned and purchased amounts, such as when a renewal order has not yet been
            processed.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Licenses Remaining</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">The total of licenses provisioned minus the total of licenses assigned. These
            licenses are available for use but haven’t yet been assigned to end users by a
            Salesforce admin.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">MAX</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">MAX is the aggregation type used to amass and draw down your org's capacity
            consumption on a Digital Wallet card. With the MAX aggregation type, Digital Wallet
            takes a snapshot of your capacity usage for all usage types on a relevant card at
            multiple intervals throughout the day. The highest value from the previous day is
            displayed in Digital Wallet as the daily use of capacity for the entire card. The MAX
            aggregation type is used on consumption-based products where usage capacity can be
            freed up by deleting files or data.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Monthly Account Summary</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">The Monthly Account Summary is a monthly usage statement that's emailed on the
            10th of the month to the primary billing contact and entitlement notification contacts
            listed on a contract record. The email shows the Salesforce usage-based products, the
            total usage of each entitlement, the remaining balance, and the usage breakdown of
            each usage type and subtype (if any).</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Multiplier</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">
            <p style="margin-bottom:0;">A multiplier is a predetermined number that’s multiplied by the units of usage
              you've consumed to get your total usage. Factors like currency and market value
              determine your multipliers.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Pay-as-you-go</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Pay-as-you-go, also known as PayGo, is a buying model where you pay for credits
            based on your actual monthly usage, with no upfront commitment. Your usage fees are
            typically invoiced each month after you've used the services.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Pre-committed</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Pre-committed is a buying model where you agree to use a specific amount of
            credits over a set period in exchange for a volume discount. Instead of paying for
            everything upfront, you're typically invoiced monthly based on your actual usage. You
            can receive a shortfall invoice if you don't use your full pre-committed
            quantity.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Pre-purchased</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Pre-purchased is a buying model where you pay up front for a specific quantity of
            entitlements, with usage being drawn down from your balance. This buying model is
            ideal for businesses with predictable, consistent usage. If you use more than you
            purchased, you typically receive an invoice for the additional consumption used. Any
            unused pre-purchased entitlements are forfeited at the end of the contract
            term.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Rate Card</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">A rate card is a pricing breakdown doc that's shared with customers who have
            consumption-based products. Rate cards show the usage types, what counts as a unit of
            usage for each usage type, and a number called a multiplier that's used to calculate
            usage.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Raw usage</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Raw usage is the number of individual usage events that took place for a usage
            type. For some usage types, many events of raw usage have to occur to equal 1 unit of
            usage. </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Resource</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">The resource associated with the usage event. For example: Segment API name,
            Agent Action API name, Transform API name, and so on.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Resource type</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">The object associated with the resource.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Root resource</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">The root resource that generated the usage. For example: Agent API name,
            populated only for Flex Credits.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Retired</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Retired indicates that the remaining entitlements have been converted and added
            to another existing card. The historical consumption data for the retired card appears
            only on the retired card, while any new consumption appears on the the card where the
            entitlements moved. The retired card remains on the homepage until the associated
            contract expires.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Standard tag</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Salesforce managed tags, automatically applied to a resource, such as agent,
            action, pipeline, and more. Standard tags provide additional information to be used in
            usage analytics and are integrated into the Digital Wallet out-of-the-box Data 360 and
            Tableau Next dashboards.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">SUM</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">SUM is the aggregation type used to amass and draw down your credit usage on a
            Digital Wallet card. With the SUM aggregation type, usage calculations are processed
            and displayed in Digital Wallet multiple times a day. SUM calculations are used on
            consumption-based products where usage accumulates and it can't be deleted to free up
            more usage space.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Unit</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">
            <p>A unit is a predetermined number that your raw usage is divided by to give you the
              amount of usage you've consumed.</p>
            <p style="margin-bottom:0;">Think of a unit as the number of raw usage events that have to occur to equal 1
              instance of usage for a usage type.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Unlimited</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Unlimited is a buying model that provides you with uncapped access to Salesforce
            consumption-based products, such as Agentforce and Data 360, for a fixed upfront price
            and set term length. Designed to accelerate enterprise adoption and innovation, this
            model delivers complete cost predictability by eliminating usage-based billing and the
            risk of overages or shortfalls.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Usage Subtype</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Usage subtypes are the subcategories of metrics-defined resources offered by
            consumption-based products. A usage type has a subtype when the resource can be used
            in multiple ways. For example, if the usage type you use is SMS messages, a subtype of
            that could be SMS messages to France.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Usage Type</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">Usage types are metrics-defined resources offered by consumption-based products.
            In Digital Wallet, related usage types are bundled together. Depending on the product,
            a usage type could be anything from SMS messages to data queries.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e36 ">Volume-Based Multiplier</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d17799e39 ">A tiered pricing structure that automatically decreases the usage multiplier when
            monthly consumption reaches specific thresholds, providing discounted rates as usage
            increases.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Buying Models for Consumption-Based Products](https://help.salesforce.com/s/articleView?id=xcloud.wallet_buying_models.htm&release=264.0.0&type=5 "Salesforce consumption-based products, such as Agentforce and Data 360, have multiple buying models: pre-purchased, pre-committed, pay-as-you-go, and unlimited. Digital Wallet supports the usage tracking and analysis for all of these buying models.")