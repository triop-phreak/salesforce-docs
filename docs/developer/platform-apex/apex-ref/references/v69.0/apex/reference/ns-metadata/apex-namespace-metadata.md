---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93425fc1c3b5ba8fea6d98d23043fdc75bb2f2f7a8136b8245e9b6e9426cdccc
title: Metadata Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/apex-namespace-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e601244b61b0746511ba621e1bea6ae9c6ae933396f080effcae4ae42d33345c
products:
  - Salesforce Platform
---

# Metadata Namespace

The `Metadata` namespace provides classes and methods for working with custom metadata in Salesforce

Salesforce uses metadata types and components to represent org configuration and customization. Metadata is used for org settings that admins control or configuration information applied by installed apps and packages. Use the classes in the `Metadata` namespace to access metadata from within Apex code.

Metadata access in Apex is available for Apex classes using API version 40.0 and later.

For more information, see [Metadata](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-metadata.html).

The following are the classes in the `Metadata` namespace.

-   **[AnalyticsCloudComponentLayoutItem Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/analyticscloudcomponentlayoutitem/apex-class-metadata-analyticscloudcomponentlayoutitem.md#analyticscloudcomponentlayoutitem-class)**  


    Represents the settings for a Wave Analytics dashboard on a standard or custom page.

-   **[ConsoleComponent Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/consolecomponent/apex-class-metadata-consolecomponent.md#consolecomponent-class)**  


    Represents a custom console component on a section of a page layout.

-   **[Container Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/container/apex-class-metadata-container.md#container-class)**  


    Represents a location and style in which to display more than one custom console component in the sidebars of the console.

-   **[CustomConsoleComponents Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/customconsolecomponents/apex-class-metadata-customconsolecomponents.md#customconsolecomponents-class)**  


    Represents custom console components (Visualforce pages, lookup fields, or related lists) on a page layout.

-   **[CustomMetadata Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/custommetadata/apex-class-metadata-custommetadata.md#custommetadata-class)**  


    Represents records of custom metadata types.

-   **[CustomMetadataValue Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/custommetadatavalue/apex-class-metadata-custommetadatavalue.md#custommetadatavalue-class)**  


    Represents custom metadata values for a custom metadata component.

-   **[DeployCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/deploycallback/apex-interface-metadata-deploycallback.md#deploycallback-interface)**  


    An interface for metadata deployment callback classes.

-   **[DeployCallbackContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/deploycallbackcontext/apex-class-metadata-deploycallbackcontext.md#deploycallbackcontext-class)**  


    Represents context information for a deployment job.

-   **[DeployContainer Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/deploycontainer/apex-class-metadata-deploycontainer.md#deploycontainer-class)**  


    Represents a container for custom metadata components to be deployed.

-   **[DeployDetails Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/deploydetails/apex-class-metadata-deploydetails.md#deploydetails-class)**  


    Contains detailed information on deployed components.

-   **[DeployMessage Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/deploymessage/apex-class-metadata-deploymessage.md#deploymessage-class)**  


    Represents result information for the deployment of a metadata component.

-   **[DeployProblemType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/deployproblemtype/apex-enum-metadata-deployproblemtype.md)**  


    Describes the problem type for an unsuccessful component deploy.

-   **[DeployResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/deployresult/apex-class-metadata-deployresult.md#deployresult-class)**  


    Represents the results of a metadata deployment.

-   **[DeployStatus Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/deploystatus/apex-enum-metadata-deploystatus.md)**  


    The result status of a deployment.

-   **[FeedItemTypeEnum Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/feeditemtypeenum/apex-enum-metadata-feeditemtypeenum.md)**  


    The type of feed item in a feed-based page layout.

-   **[FeedLayout Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/feedlayout/apex-class-metadata-feedlayout.md#feedlayout-class)**  


    Represents the values that define the feed view of a feed-based page layout. Feed-based layouts are available on Account, Case, Contact, Lead, Opportunity, custom, and external objects. They include a feed view and a detail view.

-   **[FeedLayoutComponent Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/feedlayoutcomponent/apex-class-metadata-feedlayoutcomponent.md#feedlayoutcomponent-class)**  


    Represents a component in the feed view of a feed-based page layout.

-   **[FeedLayoutComponentType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/feedlayoutcomponenttype/apex-enum-metadata-feedlayoutcomponenttype.md)**  


    Indicates the type of feed layout component.

-   **[FeedLayoutFilter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/feedlayoutfilter/apex-class-metadata-feedlayoutfilter.md#feedlayoutfilter-class)**  


    Represents a feed filter option in the feed view of a feed-based page layout. A filter can have only `standardFilter` or `feedItemType` set.

-   **[FeedLayoutFilterPosition Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/feedlayoutfilterposition/apex-enum-metadata-feedlayoutfilterposition.md)**  


    Describes where the feed filters list is included in the layout.

-   **[FeedLayoutFilterType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/feedlayoutfiltertype/apex-enum-metadata-feedlayoutfiltertype.md)**  


    The type of feed layout filter.

-   **[Layout Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/layout/apex-class-metadata-layout.md#layout-class)**  


    Represents the metadata associated with a page layout.

-   **[LayoutColumn Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/layoutcolumn/apex-class-metadata-layoutcolumn.md#layoutcolumn-class)**  


    Represents the items in a column within a layout section.

-   **[LayoutHeader Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/layoutheader/apex-enum-metadata-layoutheader.md)**  


    Represents tagging types used for `Metadata.Layout.headers`

-   **[LayoutItem Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/layoutitem/apex-class-metadata-layoutitem.md#layoutitem-class)**  


    Represents the valid values that define a layout item.

-   **[LayoutSection Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/layoutsection/apex-class-metadata-layoutsection.md#layoutsection-class)**  


    Represents a section of a page layout, such as the Custom Links section.

-   **[LayoutSectionStyle Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/layoutsectionstyle/apex-enum-metadata-layoutsectionstyle.md)**  


    Describes the possible styles for a layout section.

-   **[Metadata Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/metadata/apex-class-metadata-metadata.md#metadata-class)**  


    An abstract base class that represents a custom metadata component.

-   **[MetadataType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/metadatatype/apex-enum-metadata-metadatatype.md)**  


    Represents the custom metadata components available in Apex.

-   **[MetadataValue Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/metadatavalue/apex-class-metadata-metadatavalue.md#metadatavalue-class)**  


    An abstract base class that represents a custom metadata component field.

-   **[MiniLayout Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/minilayout/apex-class-metadata-minilayout.md#minilayout-class)**  


    Represents a mini view of a record in the Console tab, hover details, and event overlays.

-   **[Operations Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/operations/apex-class-metadata-operations.md#operations-class)**  


    Represents a class to execute metadata operations, such as retrieving or deploying custom metadata.

-   **[PlatformActionList Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/platformactionlist/apex-class-metadata-platformactionlist.md#platformactionlist-class)**  


    Represents the list of actions, and their order, that display in the Salesforce mobile action bar for the layout.

-   **[PlatformActionListContextEnum Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/platformactionlistcontextenum/apex-enum-metadata-platformactionlistcontextenum.md)**  


    Describes the different contexts of action lists.

-   **[PlatformActionListItem Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/platformactionlistitem/apex-class-metadata-platformactionlistitem.md#platformactionlistitem-class)**  


    Represents an action in the platform action list for a layout.

-   **[PlatformActionTypeEnum Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/platformactiontypeenum/apex-enum-metadata-platformactiontypeenum.md)**  


    The type of action for a `PlatformActionListItem`.

-   **[PrimaryTabComponents Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/primarytabcomponents/apex-class-metadata-primarytabcomponents.md#primarytabcomponents-class)**  


    Represents custom console components on primary tabs in the Salesforce console.

-   **[QuickActionList Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/quickactionlist/apex-class-metadata-quickactionlist.md#quickactionlist-class)**  


    Represents the list of actions associated with the page layout.

-   **[QuickActionListItem Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/quickactionlistitem/apex-class-metadata-quickactionlistitem.md#quickactionlistitem-class)**  


    Represents an action in the `QuickActionList`.

-   **[RelatedContent Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/relatedcontent/apex-class-metadata-relatedcontent.md#relatedcontent-class)**  


    Represents the Mobile Cards section of the page layout.

-   **[RelatedContentItem Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/relatedcontentitem/apex-class-metadata-relatedcontentitem.md#relatedcontentitem-class)**  


    Represents an individual item in the `RelatedContent` list.

-   **[RelatedList Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/relatedlist/apex-class-metadata-relatedlist.md#relatedlist-class)**  


    Represents related list custom components on the sidebars of the Salesforce console.

-   **[RelatedListItem Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/relatedlistitem/apex-class-metadata-relatedlistitem.md#relatedlistitem-class)**  


    Represents an item in the related list in a page layout.

-   **[ReportChartComponentLayoutItem Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/reportchartcomponentlayoutitem/apex-class-metadata-reportchartcomponentlayoutitem.md#reportchartcomponentlayoutitem-class)**  


    Represents the settings for a report chart on a standard or custom page.

-   **[ReportChartComponentSize Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/reportchartcomponentsize/apex-enum-metadata-reportchartcomponentsize.md)**  


    Describes the size of the displayed report chart component.

-   **[SidebarComponent Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/sidebarcomponent/apex-class-metadata-sidebarcomponent.md#sidebarcomponent-class)**  


    Represents a specific custom console component to display in a container that hosts multiple components in one of the sidebars of the Salesforce console.

-   **[SortOrder Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/sortorder/apex-enum-metadata-sortorder.md)**  


    Describes the sort order of a related list.

-   **[StatusCode Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/statuscode/apex-enum-metadata-statuscode.md)**  


    Describes the status code for an unsuccessful component deploy.

-   **[SubtabComponents Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/subtabcomponents/apex-class-metadata-subtabcomponents.md#subtabcomponents-class)**  


    Represents custom console components on subtabs in the Salesforce console.

-   **[SummaryLayoutStyleEnum Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/summarylayoutstyleenum/apex-enum-metadata-summarylayoutstyleenum.md)**  


    Describes the highlights panel style for a `SummaryLayout`.

-   **[SummaryLayout Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/summarylayout/apex-class-metadata-summarylayout.md#summarylayout-class)**  


    Controls the appearance of the highlights panel, which summarizes key fields in a grid at the top of a page layout, when Case Feed is enabled.

-   **[SummaryLayoutItem Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/summarylayoutitem/apex-class-metadata-summarylayoutitem.md#summarylayoutitem-class)**  


    Controls the appearance of an individual field and its column and row position within the highlights panel grid, when Case Feed is enabled. You can have two fields per each grid in a highlights panel.

-   **[UiBehavior Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-metadata/uibehavior/apex-enum-metadata-uibehavior.md)**  


    Describes the behavior for a layout item on a layout page.


