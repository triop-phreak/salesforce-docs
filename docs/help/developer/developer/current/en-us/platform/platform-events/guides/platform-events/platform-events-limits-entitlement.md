---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d19601342b59e5790eeb3c6193b40d2e132b692d340d5610e718641e778034e
title: Increase Your Event Delivery and Publishing Allocations with a Platform Event Add-On License
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-limits-entitlement.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-entitlement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c7097d24b21b46c46803ae1936874474934f88244114b85c419383bc130ff5e
products:
  - Salesforce Platform
---

# Increase Your Event Delivery and Publishing Allocations with a Platform Event Add-On License

To increase your event delivery allocation for Pub/Sub API, CometD, `empApi` Lightning components, and event relays, purchase an add-on for additional platform events. The add-on moves your event delivery usage to a monthly usage-based entitlement model and allows for spikes in usage. To purchase an add-on, contact your Salesforce Account Representative.

Check out the benefits and facts about an add-on license.

-   The add-on increases the 24-hour allocation of delivered event messages by 100,000 per day (3 million a month) as a usage-based entitlement.
-   The add-on increases the hourly event publishing allocation by 25,000 events per hour.
-   The daily delivery usage isn’t as strictly enforced as the default allocation. The add-on allows for spikes in usage through a grace allocation. The grace allocation is higher than the allocation that you purchased through the add-on license. As long as the daily event delivery usage is within the grace allocation, your subscribers aren’t stopped and can continue receiving events. Salesforce reserves the right to adjust grace allocations at any time.
-   The entitlement is reset every month after your contract start date.
-   Entitlement usage is computed only for production orgs. It isn’t available in sandbox or trial orgs. For more information, see [Usage-based Entitlement Fields](https://help.salesforce.com/articleView?id=users_usagebased_entitlements_fields.htm).
-   Salesforce monitors event overages based on a calendar month, starting with your contract start date. If you exceed the monthly entitlement, Salesforce contacts you to discuss your event usage needs. The entitlement used for monitoring monthly event overages is the daily allocation multiplied by 30.

<sfdocstbl><table>
<caption>
  Table 1. Example: Usage-Based Entitlement with One High-Volume Platform Event Add-On License
</caption>
<col>
</col>
<col>
</col>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Description
    </th>
    <th>
      Subscriber Clients
    </th>
    <th>
      Performance and Unlimited Editions
    </th>
    <th>
      Enterprise Edition and Professional Edition (with API Add-On)
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      Event Delivery: entitlement for delivered event messages, shared by all clients.
      <p>
        You can exceed this entitlement by a certain amount before receiving an error. Salesforce uses the monthly entitlement for event overage monitoring. The monthly entitlement is returned in the
        <code>limits</code>
        REST API resource.
      </p>
    </td>
    <td>
      <p>
        This entitlement applies to:
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        Pub/Sub API
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        CometD
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        <code>empApi</code>
        Lightning component
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        Event relays
      </p>
      <p>
        This allocation doesn’t apply to:
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/crossmark_16x16.png" alt="No" />
        Apex triggers
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/crossmark_16x16.png" alt="No" />
        Flows
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/crossmark_16x16.png" alt="No" />
        Process Builder processes
      </p>
    </td>
    <td>
      Last 24 hours: 150,000 (50 K included with org license + 100 K from add-on license + grace amount)
      <p>
        Monthly entitlement: 4.5 million (1.5 million included with org license + 3 million from add-on license)
      </p>
    </td>
    <td>
      Last 24 hours: 125,000 (25 K included with org license + 100 K from add-on license + grace amount)
      <p>
        Monthly entitlement: 3.75 million (0.75 million included with org license + 3 million from add-on license)
      </p>
    </td>
  </tr>
  <tr>
    <td>
      Event Publishing: maximum number of event messages published per hour.
    </td>
    <td>
      This allocation applies to all publishing methods, including:
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        Apex
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        Pub/Sub API
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        REST API
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        SOAP API
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        Bulk API
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        Flows
      </p>
      <p><image src="https://developer.salesforce.com/media/platform-events/checkmark_16.png" alt="Yes" />
        Process Builder processes
      </p>
    </td>
    <td>
      275,000 (250 K included with org license + 25 K from add-on license)
    </td>
    <td>
      275,000 (250 K included with org license + 25 K from add-on license)
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

