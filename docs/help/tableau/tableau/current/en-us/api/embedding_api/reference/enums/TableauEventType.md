---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa27c97b25ef39fe6056001fe0aa9b4bc907dab13bffbfad3d9c8c15da15e59d
title: TableauEventType | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/enums/TableauEventType.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/TableauEventType.html
source_site: help.tableau.com
content_type: documentation
content_hash: 94aa32e0a829ab569d1aa597fac4976753c01630caee9c7fffe368ea74ea8eee
description: Documentation for Tableau Embedding API
---
- TableauEventType

# Enumeration TableauEventType

Represents the type of tableau embedding event that can be listened for.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:290

##### Index

### Authoring

[WorkbookPublished](#workbookpublished) [WorkbookPublishedAs](#workbookpublishedas) [WorkbookReadyToClose](#workbookreadytoclose)

### Authoring, Viewing

[EditInDesktopButtonClicked](#editindesktopbuttonclicked) [FirstVizSizeKnown](#firstvizsizeknown)

### Authoring, Viewing, AskData

[IframeSrcUpdated](#iframesrcupdated) [VizLoadError](#vizloaderror)

### Authoring, Viewing, Pulse

[FirstInteractive](#firstinteractive)

### Pulse

[FirstPulseMetricSizeKnown](#firstpulsemetricsizeknown) [PulseError](#pulseerror) [PulseFiltersChanged](#pulsefilterschanged) [PulseInsightDiscovered](#pulseinsightdiscovered) [PulseMetricSizeChanged](#pulsemetricsizechanged) [PulseTimeDimensionChanged](#pulsetimedimensionchanged) [PulseUrlChanged](#pulseurlchanged)

### Viewing

[CustomMarkContextMenuEvent](#custommarkcontextmenuevent) [CustomViewLoaded](#customviewloaded) [CustomViewRemoved](#customviewremoved) [CustomViewSaved](#customviewsaved) [CustomViewSetDefault](#customviewsetdefault) [EditButtonClicked](#editbuttonclicked) [FilterChanged](#filterchanged) [MarkSelectionChanged](#markselectionchanged) [ParameterChanged](#parameterchanged) [StoryPointSwitched](#storypointswitched) [SummaryDataChanged](#summarydatachanged) [TabSwitched](#tabswitched) [ToolbarStateChanged](#toolbarstatechanged) [UrlAction](#urlaction)

## Authoring

### WorkbookPublished[](#workbookpublished)

WorkbookPublished: "workbookpublished"

Raised when the workbook has been published. This notification is sent when using embedded web authoring functionality.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:383

### WorkbookPublishedAs[](#workbookpublishedas)

WorkbookPublishedAs: "workbookpublishedas"

Raised when "publish as" is successful. This notification is sent when using embedded web authoring functionality.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:389

### WorkbookReadyToClose[](#workbookreadytoclose)

WorkbookReadyToClose: "workbookreadytoclose"

Raised when the workbook is ready to close. This notification is sent when using embedded web authoring functionality.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:377

## Authoring, Viewing

### EditInDesktopButtonClicked[](#editindesktopbuttonclicked)

EditInDesktopButtonClicked: "editindesktopbuttonclicked"

Raised when the user clicks on the Edit In Desktop Button.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:329

### FirstVizSizeKnown[](#firstvizsizeknown)

FirstVizSizeKnown: "firstvizsizeknown"

Fired when viz size is known

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:341

## Authoring, Viewing, AskData

### IframeSrcUpdated[](#iframesrcupdated)

IframeSrcUpdated: "iframesrcupdated"

Raised after the iframe src attribute has been updated

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:423

### VizLoadError[](#vizloaderror)

VizLoadError: "vizloaderror"

Raised when an error occurs while loading the contents of the webcomponent.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:417

## Authoring, Viewing, Pulse

### FirstInteractive[](#firstinteractive)

FirstInteractive: "firstinteractive"

Fired when a viz first becomes interactive

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:347

## Pulse

### FirstPulseMetricSizeKnown[](#firstpulsemetricsizeknown)

FirstPulseMetricSizeKnown: "firstpulsemetricsizeknown"

Fired when the Pulse metric size is known

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:446

### PulseError[](#pulseerror)

PulseError: "pulseerror"

Fired when an internal Pulse error is encountered.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:453

### PulseFiltersChanged[](#pulsefilterschanged)

PulseFiltersChanged: "pulsefilterschanged"

Fired when the Pulse filters change

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:460

### PulseInsightDiscovered[](#pulseinsightdiscovered)

PulseInsightDiscovered: "pulseinsightdiscovered"

Fired when a Pulse insight is discovered

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:467

### PulseMetricSizeChanged[](#pulsemetricsizechanged)

PulseMetricSizeChanged: "pulsemetricsizechanged"

Fired when the Pulse metric size changes

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:474

### PulseTimeDimensionChanged[](#pulsetimedimensionchanged)

PulseTimeDimensionChanged: "pulsetimedimensionchanged"

Fired when the Pulse metric time dimension changes

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:481

### PulseUrlChanged[](#pulseurlchanged)

PulseUrlChanged: "pulseurlchanged"

Fired when the Pulse URL changes

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:488

## Viewing

### CustomMarkContextMenuEvent[](#custommarkcontextmenuevent)

CustomMarkContextMenuEvent: "custommarkcontextmenu"

Raised when a custom mark context menu is clicked.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:353

### CustomViewLoaded[](#customviewloaded)

CustomViewLoaded: "customviewloaded"

Raised when a custom view has finished loading. This event is raised after the callback function for [FirstInteractive](#firstinteractive) (if any) has been called.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:296

### CustomViewRemoved[](#customviewremoved)

CustomViewRemoved: "customviewremoved"

Raised when a custom view has been removed.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:303

### CustomViewSaved[](#customviewsaved)

CustomViewSaved: "customviewsaved"

Raised when a custom view has been saved (newly created or updated).

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:310

### CustomViewSetDefault[](#customviewsetdefault)

CustomViewSetDefault: "customviewsetdefault"

Raised when a custom view has been set as the default view for a workbook.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:317

### EditButtonClicked[](#editbuttonclicked)

EditButtonClicked: "editbuttonclicked"

Raised when the user clicks on the Edit Button.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:323

### FilterChanged[](#filterchanged)

FilterChanged: "filterchanged"

Raised when any filter has changed state. You can use this event type with TableauViz objects.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:335

### MarkSelectionChanged[](#markselectionchanged)

MarkSelectionChanged: "markselectionchanged"

The selected marks on a visualization have changed. You can use this event type with TableauViz objects.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:359

### ParameterChanged[](#parameterchanged)

ParameterChanged: "parameterchanged"

A parameter has had its value modified. You can use this event type with \[\[Parameter\]\] objects.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:365

### StoryPointSwitched[](#storypointswitched)

StoryPointSwitched: "storypointswitched"

Raised after a new story point becomes active.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:410

### SummaryDataChanged[](#summarydatachanged)

SummaryDataChanged: "summarydatachanged"

Raised when changes are made to summary data.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:430

### TabSwitched[](#tabswitched)

TabSwitched: "tabswitched"

Raised after a tab switch occurs (the active sheet has changed). Guarantees the viz object will be interactive after this.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:403

### ToolbarStateChanged[](#toolbarstatechanged)

ToolbarStateChanged: "toolbarstatechanged"

Raised when a toolbar button or control becomes available or becomes unavailable.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:371

### UrlAction[](#urlaction)

UrlAction: "urlaction"

Raised when a URL action occurs. See the [UrlActionEvent](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/UrlActionEvent.html) class.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/Enums.ts:396

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Authoring

[WorkbookPublished](#workbookpublished)[WorkbookPublishedAs](#workbookpublishedas)[WorkbookReadyToClose](#workbookreadytoclose)

Authoring, Viewing

[EditInDesktopButtonClicked](#editindesktopbuttonclicked)[FirstVizSizeKnown](#firstvizsizeknown)

Authoring, Viewing, AskData

[IframeSrcUpdated](#iframesrcupdated)[VizLoadError](#vizloaderror)

Authoring, Viewing, Pulse

[FirstInteractive](#firstinteractive)

Pulse

[FirstPulseMetricSizeKnown](#firstpulsemetricsizeknown)[PulseError](#pulseerror)[PulseFiltersChanged](#pulsefilterschanged)[PulseInsightDiscovered](#pulseinsightdiscovered)[PulseMetricSizeChanged](#pulsemetricsizechanged)[PulseTimeDimensionChanged](#pulsetimedimensionchanged)[PulseUrlChanged](#pulseurlchanged)

Viewing

[CustomMarkContextMenuEvent](#custommarkcontextmenuevent)[CustomViewLoaded](#customviewloaded)[CustomViewRemoved](#customviewremoved)[CustomViewSaved](#customviewsaved)[CustomViewSetDefault](#customviewsetdefault)[EditButtonClicked](#editbuttonclicked)[FilterChanged](#filterchanged)[MarkSelectionChanged](#markselectionchanged)[ParameterChanged](#parameterchanged)[StoryPointSwitched](#storypointswitched)[SummaryDataChanged](#summarydatachanged)[TabSwitched](#tabswitched)[ToolbarStateChanged](#toolbarstatechanged)[UrlAction](#urlaction)