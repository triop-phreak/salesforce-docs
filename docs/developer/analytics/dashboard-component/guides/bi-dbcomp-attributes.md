---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1307945bc54b9ce9c528316b9a1082c7d92014da46527780e123fd546b09771a
title: Attributes for Analytics Dashboards Aura Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/dashboard-component/guides/bi-dbcomp-attributes.md
canonical_url: https://developer.salesforce.com/docs/analytics/dashboard-component/guide/bi-dbcomp-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5ab4fcb709ab72ee65296268aa2158806f3e461663b3ee7033e28767033995a
products:
  - CRM Analytics
---
# Attributes for Analytics Dashboards Aura Component

The Aura CRM Analytics dashboard component has attributes that you can set programmatically to render and interact with a CRM Analytics dashboard on a page at runtime.

## Attributes

| Name                       | Type        | Required or Optional                         | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------- | ----------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `access​Token`             | string      | Optional                                     | A valid access token obtained by logging into Salesforce. Useful when Lightning Out uses the component in a non-Salesforce domain.                                                                                                                                                                                                                                                                                                                                                   |
| `body`                     | component[] | Optional                                     | Inherited from `aura:component`. The body of the component. In markup, this is everything in the body of the tag.|
| `dashboard​Id`             | string      | Required if `developerName` isn’t specified. | The unique ID of the dashboard. You can get the ID using the `describeDashboard` method of the `wave:sdk` component. If the `developerName` attribute is specified, don’t include this attribute.                                                                                                                                                                                                                                                                                    |
| `developer​Name`           | string      | Required if `dashboardId` isn’t specified.   | The unique developer name of the dashboard. You can get the developerName using the `describeDashboard` method of the `wave:sdk` component. If the `dashboardId` attribute is specified, don’t include this attribute.                                                                                                                                                                                                                                                               |
| `enable​Notifications`     | boolean     | Optional                                     | Allows users to set conditions and get notified about updates to dashboard widgets (`true`) or not (`false`). And when Show Header is true, this option also surfaces the notifications icon in the dashboard header, which opens the notifications management panel for editing and deleting notifications. If you enable Show Header, it’s recommended that the dashboard is at least 400 pixels in width to accommodate the management panel. The default value is `true`.        |
| `enable​Subscriptions`     | boolean     | Optional                                     | Allows users with permission to subscribe for periodic email updates on dashboard widgets (`true`) or not (`false`). And when Show Header is true, this option also surfaces the subscriptions icon in the dashboard header, which opens the subscriptions management panel for editing and deleting subscriptions. If you enable Show Header, it’s recommended that the dashboard is at least 400 pixels in width to accommodate the management panel. The default value is `true`. |
| `filter`                   | string      | Optional                                     | Adds selections or filters to the embedded dashboard at runtime. The filter attribute is configured using JSON. With the filter option, the dashboard is shown with only filtered data. For more information, see [Filter and Selection Syntax for Embedded Dashboards](https://help.salesforce.com/articleView?id=bi_embed_filters.htm).                                                                                                                                            |
| `height`                   | integer     | Optional                                     | Specifies the height of the dashboard in pixels. The default value is `300`.                                                                                                                                                                                                                                                                                                                                                                                                         |
| `hide​On​Error`            | boolean     | Optional                                     | Indicates whether users can see a dashboard that has an error (`false`) or not (`true`). When false, the dashboard appears but doesn’t show any data. The default value is `false`. An error can occur when a user doesn't have permission to view the dashboard or the dashboard has been deleted.                                                                                                                                                                                  |
| `is​Loaded`                | boolean     | Set by the component                         | Indicates whether the dashboard is fully loaded on the page (`true`) or not (`false`). The component code sets this flag to inform the user when the dashboard is ready for interaction. The default value is `false`.                                                                                                                                                                                                                                                               |
| `open​Links​In​New​Window` | boolean     | Optional                                     | Indicates whether links to other dashboards open in a new window (`true`) or not (`false`). The default value is `true`.                                                                                                                                                                                                                                                                                                                                                             |
| `open​Location`            | string      | Optional                                     | This option specifies where the dashboard opens when users click the open icon. The default behavior is to open the dashboard in Analytics Studio (`OPEN_IN_STUDIO`). Other options include opening the dashboard in the Salesforce Lightning tab (`OPEN_IN_TAB`) or disabling the open icon (`HIDE`).                                                                                                                                                                               |
| `page​Id`                  | string      | Optional                                     | Specifies the initial dashboard page when the component renders. If not provided, the default dashboard page is rendered.                                                                                                                                                                                                                                                                                                                                                            |
| `record​Id`                | string      | Optional                                     | The ID of the current entity for the component’s display context.                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `rendered`                 | boolean     | Set by the component                         | Indicates whether the component is rendered (`true`) or not (`false`). The component code sets this flag to inform the user when the component is ready for interaction. The default value is `true`.                                                                                                                                                                                                                                                                                |
| `show​Header`              | boolean     | Optional                                     | Indicates whether the dashboard displays with a header bar that includes dashboard information and controls including the Open in Analytics icon and the dashboard views menu (`true`) or not (`false`). The default value is `true`. The header bar automatically appears when either `showSharing` or `showTitle` is `true`.                                                                                                                                                       |
| `show​Sharing`             | boolean     | Optional                                     | Indicates whether the dashboard shows the Share icon (`true`) or not (`false`). The dashboard must be shareable. When true, users can click the icon to open the Share dialog, where they can post to Chatter and download images and data. To show the Share icon, the minimum dashboard height is 612 pixels. The default value is `false`.                                                                                                                                        |
| `show​Title`               | boolean     | Optional                                     | Indicates whether the dashboard renders with a title (`true`) or not (`false`). The default value is `true`.                                                                                                                                                                                                                                                                                                                                                                         |

## Example

Here’s an example of a CRM Analytics dashboard component with most of the attributes specified. This example shows custom values overriding the default values.

```xml
<aura:component implements="force:appHostable,force:hasRecordId">
    <wave:waveDashboard
        developerName="0FKxx000000000xxxx"
        hideOnError=true
        height="800"
        showSharing=true
        showTitle=false
        showHeader=false
        openLinksInNewWindow=false
        openLocation="OPEN_IN_TAB"
    />
</aura:component>
```

**See Also**

- [Dashboard Component Methods](https://developer.salesforce.com/docs/analytics/dashboard-component/guide/bi-dbcomp-methods.md)

- [Dashboard Component Use Cases](https://developer.salesforce.com/docs/analytics/dashboard-component/guide/bi-dbcomp-usecases.md)
