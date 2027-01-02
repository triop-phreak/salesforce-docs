---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4444015ddb157cc0b4408d89c108479590dd1ff1bb0e677d93a4de079c5db186
title: External Client API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/studio-api-ref/reference/index.md
canonical_url: https://help.tableau.com/current/api/studio-api-ref/en-us/reference/index.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3cc849e6828a076c30ced315b1dc760f971ce44e402e900feac8032ff7c7bc3b
---
- External Client API Guide
- Application
    - getGet application info
    - getList active dialogs
    - getList workspace extensions
    - postReload workspace extension
    - getCapture window screenshots
    - getGet application state
    - postInvoke dialog action
    - postOpen a file
    - postSet Data Source page visibility
    - postSet start page visibility
- Dashboards
    - getList dashboards
    - getGet a dashboard
    - getGet a dashboard document
    - postApply a dashboard document
    - getExport a dashboard image
    - postDelete a dashboard
    - postPause dashboard auto-updates
    - postRefresh dashboard now
    - postReload dashboard extensions
    - postRename a dashboard
    - postResume dashboard auto-updates
    - postAdd a blank dashboard
- Datasources
    - postRefresh a datasource's data
    - postRefresh a datasource extract
- Operations
    - getList operations
    - getGet an operation
- Service
    - getGet protected-resource metadata
    - getGet the OpenAPI document
    - getGet the API root
    - getGet capability matrix
    - getCheck API liveness
- Storyboards
    - getList storyboards
    - getGet a storyboard
    - getGet a storyboard document
    - postApply a storyboard document
    - getExport a storyboard image
    - postDelete a storyboard
    - postRefresh storyboard now
    - postRename a storyboard
    - postAdd a blank storyboard
- Workbook
    - getGet the open workbook
    - getList workbook datasources
    - getGet a workbook datasource
    - getGet a datasource document
    - postApply a datasource document
    - getList datasource logical tables
    - getGet datasource logical table data
    - postValidate datasource calculated field
    - getGet workbook diagnostics
    - getGet the workbook document
    - postApply a workbook document
    - postValidate a workbook document
    - getList workbook extensions
    - postClose workbook
    - postExport the workbook
    - postGo to a sheet
    - postRedo the last undone change
    - postSave the workbook
    - postUndo the last change
- Worksheets
    - getList worksheets
    - getGet a worksheet
    - getGet worksheet diagnostics
    - getGet a worksheet document
    - postApply a worksheet document
    - getExport a worksheet image
    - getList worksheet logical tables
    - getGet worksheet underlying data
    - getList worksheet Show Me options
    - getGet worksheet summary data
    - postDelete a worksheet
    - postPause worksheet auto-updates
    - postRefresh worksheet now
    - postReload worksheet extension
    - postRename a worksheet
    - postResume worksheet auto-updates
    - postApply Show Me to a worksheet
    - postSort a worksheet
    - postAdd a blank worksheet

[API docs by Redocly](https://redocly.com/redoc/)

# External Client API (0.2.34)

Download OpenAPI specification:Download

This REST API provides a programmatic interface for reading and authoring the open Tableau Studio document. Clients authenticate with the bearer token published in the per-user discovery file.

# [](#tag/External-Client-API-Guide)External Client API Guide

The [External Client API Guide](https://help.tableau.com/current/api/studio-api-ref/en-us/index.html) provides an overview of the External Client API and:

- [Get Started](https://help.tableau.com/current/api/studio-api-ref/en-us/docs/get-started.html)
- [Troubleshooting](https://help.tableau.com/current/api/studio-api-ref/en-us/docs/troubleshooting.html)
- [API python helper script](https://help.tableau.com/current/api/studio-api-ref/en-us/assets/samples/call-studio-api.py)

# [](#tag/Application)Application

With Application operations, you can:

- [Get information about the running Tableau Studio process](#operation/getApp)
- [List active dialogs](#operation/listActiveDialogs)
- [List workspace extensions](#operation/getWorkspaceExtensions)
- [Reload workspace extension](#operation/reloadWorkspaceExtension)
- [Capture window screenshots](#operation/getAppScreenshot)
- [Get application state](#operation/getAppState)
- [Invoke dialog action](#operation/invokeDialogAction)
- [Open a local file](#operation/openFile)
- [Set Data Source page visibility](#operation/toggleDataSourcePage)
- [Set start page visibility](#operation/toggleStartPage)

## [](#tag/Application/operation/getApp)Get application info

Returns information about the running Tableau Studio process, including its version, edition, build, operating system, locale, and repository and log paths.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/app

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/app

### Response samples

- 200
- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

`{  - "applicationVersion": "string", - "edition": "string", - "build": "string", - "os": "string", - "locale": "string", - "repositoryLocation": "string", - "logLocation": "string", - "isStartPageVisible": true, - "isDataSourcePageActive": true, - "isPresentationMode": true, - "isCanvasMode": true  }`

## [](#tag/Application/operation/listActiveDialogs)List active dialogs

Returns the dialogs that are open, including ones that are preparing, suspended, or closing. Each active dialog includes the session id and revision used to invoke an action.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/app/dialogs

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/app/dialogs

### Response samples

- 200
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "dialogs": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "uiSnapshotAvailable": true, - "recentActions": [          - {                  - "sessionId": "string",         - "revision": 0,         - "requestId": "string",         - "state": "pending",         - "effect": "none",         - "code": "string",         - "expiresInMilliseconds": 0                  }          ]  }`

## [](#tag/Application/operation/getWorkspaceExtensions)List workspace extensions

Returns workspace extensions installed for this user, including disabled ones. Each entry has a stable id for the reload operation.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/app/extensions

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/app/extensions

### Response samples

- 200
- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "extensions": [          - {                  - "id": "string",         - "extensionKey": {                          - "id": "string",             - "version": "string",             - "url": "string"                          },         - "name": "string",         - "author": "string",         - "isEnabled": true                  }          ]  }`

## [](#tag/Application/operation/reloadWorkspaceExtension)Reload workspace extension

Reloads a workspace extension from the Packages folder and refreshes any of its open pages. Extensions removed from that folder are removed from Studio. An unknown id returns 404.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The workspace extension&amp;#39;s id, as returned by GET /v0/app/extensions.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The workspace extension's id, as returned by GET /v0/app/extensions.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: workspace-extension-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/app/extensions/{id}:reload

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/app/extensions/{id}:reload

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Application/operation/getAppScreenshot)Capture window screenshots

Saves a PNG of each open Studio window to the given directory and returns the file paths.

##### Authorizations:

_bearerAuth_

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="outputPath" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">outputPath</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Absolute directory where the screenshots are written.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Absolute directory where the screenshots are written.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/app/screenshot

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/app/screenshot

### Response samples

- 200
- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "filePaths": [          - "string"          ]  }`

## [](#tag/Application/operation/getAppState)Get application state

Returns whether Studio is idle or blocked, and which dialogs or activities are in the way.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/app/state

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/app/state

### Response samples

- 200
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "state": "string", - "blockedBy": "string", - "uiSnapshotAvailable": true, - "activeActivities": [          - "string"          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Application/operation/invokeDialogAction)Invoke dialog action

Runs one action on an active dialog. Copy the dialog identity from the dialog list, and send a new request id for each attempt.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="dialog" class="sc-hABBmJ sc-fHejqy sc-jiaSqj cqoAxn hfWKVF gIkRoy"><span class="sc-ifyrAs hIHfpT"></span><button aria-label="expand dialog"><span class="property-name">dialog</span><svg class="sc-eTNRI jIsRbK" version="1.1" viewBox="0 0 24 24" x="0" xmlns="http://www.w3.org/2000/svg" y="0" aria-hidden="true"><polygon points="17.3 8.3 12 13.6 6.7 8.3 5.3 9.7 12 16.4 18.7 9.7 "></polygon></svg></button><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">object</span><span class="sc-gUjWJS sc-jgraLO itHPsH iUxudT"> (<!-- -->DialogIdentity<!-- -->) </span></div> <div><div html="<p>Dialog to act on, copied from the dialog list.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Dialog to act on, copied from the dialog list.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="requestId" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">requestId</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span><span> <span class="sc-gUjWJS sc-cmfnrN itHPsH iOjfOC"> <!-- -->[ 1 .. 128 ] characters<!-- --> </span></span><span class="sc-gUjWJS sc-ejCKsa itHPsH gSlWhd">^[!-~]+$</span></div> <div><div html="<p>Id for this attempt. Send the same id to retry it.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Id for this attempt. Send the same id to retry it.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="action" class="sc-hABBmJ sc-fHejqy sc-jiaSqj cqoAxn hfWKVF gIkRoy"><span class="sc-ifyrAs hIHfpT"></span><button aria-label="expand action"><span class="property-name">action</span><svg class="sc-eTNRI jIsRbK" version="1.1" viewBox="0 0 24 24" x="0" xmlns="http://www.w3.org/2000/svg" y="0" aria-hidden="true"><polygon points="17.3 8.3 12 13.6 6.7 8.3 5.3 9.7 12 16.4 18.7 9.7 "></polygon></svg></button><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">object or object or object or object or object or object or object or object or object</span><span class="sc-gUjWJS sc-jgraLO itHPsH iUxudT"> (<!-- -->DialogActionInvocation<!-- -->) </span></div> <div><div html="" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"></div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/app:invokeDialogAction

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/app:invokeDialogAction

### Request samples

- Payload

Content type

application/json

Copy

Expand all Collapse all

`{  - "dialog": {          - "objectName": "string",     - "title": "string",     - "className": "string",     - "sessionId": "string",     - "revision": 9223372036854776000          }, - "requestId": "string", - "action": {          - "kind": "button",     - "label": "string"          }  }`

### Response samples

- 200
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "outcome": "dispatched-pending", - "dialog": {          - "objectName": "string",     - "title": "string",     - "className": "string",     - "sessionId": "string",     - "revision": 9223372036854776000          }, - "status": {          - "sessionId": "string",     - "revision": 0,     - "requestId": "string",     - "state": "pending",     - "effect": "none",     - "code": "string",     - "expiresInMilliseconds": 0          }, - "uiSnapshotAvailable": true, - "dialogs": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Application/operation/openFile)Open a file

Opens a local file by path. A workbook file opens as a workbook. A data file attaches to the open workbook, and creates a workbook when none is open. Opening another workbook starts a new Studio window, and this session stays on the original workbook.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="filePath" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">filePath</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The absolute path of the local file to open.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The absolute path of the local file to open.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body, unsupported-file-type.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: file-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/app:openFile

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/app:openFile

### Request samples

- Payload

Content type

application/json

Copy

`{  - "filePath": "string"  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Application/operation/toggleDataSourcePage)Set Data Source page visibility

Sets whether the Data Source page is the active tab. Sending the same state again changes nothing.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="isDataSourcePageActive" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">isDataSourcePageActive</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">boolean</span></div> <div><div html="<p>True to show the Data Source page.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>True to show the Data Source page.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/app:toggleDataSourcePage

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/app:toggleDataSourcePage

### Request samples

- Payload

Content type

application/json

Copy

`{  - "isDataSourcePageActive": true  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Application/operation/toggleStartPage)Set start page visibility

Sets whether the Tableau Studio start page is visible and returns the resulting visibility. Repeated requests for the same visibility have no additional effect.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="isStartPageVisible" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">isStartPageVisible</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">boolean</span></div> <div><div html="<p>True when the start page is visible.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>True when the start page is visible.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/app:toggleStartPage

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/app:toggleStartPage

### Request samples

- Payload

Content type

application/json

Copy

`{  - "isStartPageVisible": true  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

`{  - "isStartPageVisible": true  }`

# [](#tag/Dashboards)Dashboards

With Dashboards operations, you can:

- [List the dashboards in the open workbook](#operation/listDashboards)
- [Get a single dashboard's metadata](#operation/getDashboard)
- [Get a dashboard as Tableau XML](#operation/getDashboardDocument)
- [Apply a dashboard document](#operation/applyDashboardDocument)
- [Export a dashboard image](#operation/exportDashboardImage)
- [Delete a dashboard](#operation/deleteDashboard)
- [Pause dashboard auto-updates](#operation/pauseDashboardAutoUpdates)
- [Refresh dashboard now](#operation/refreshDashboardNow)
- [Reload dashboard extensions](#operation/reloadDashboardExtensions)
- [Rename a dashboard](#operation/renameDashboard)
- [Resume dashboard auto-updates](#operation/resumeDashboardAutoUpdates)
- [Add a blank dashboard](#operation/addDashboard)

## [](#tag/Dashboards/operation/listDashboards)List dashboards

Lists the dashboards contained in the open workbook.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/dashboards

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards

### Response samples

- 200
- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "dashboards": [          - {                  - "type": "string",         - "id": "string",         - "name": "string",         - "hidden": true,         - "isActiveSheet": true,         - "index": 0,         - "isAutoUpdatesPaused": true,         - "containedSheets": [                          - "string"                          ]                  }          ]  }`

## [](#tag/Dashboards/operation/getDashboard)Get a dashboard

Returns the metadata for a single dashboard in the open workbook identified by its id.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/dashboards/{id}

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards/{id}

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "type": "string", - "id": "string", - "name": "string", - "hidden": true, - "isActiveSheet": true, - "index": 0, - "isAutoUpdatesPaused": true, - "containedSheets": [          - "string"          ]  }`

## [](#tag/Dashboards/operation/getDashboardDocument)Get a dashboard document

Returns the dashboard as Tableau XML.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/dashboards/{id}/document

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards/{id}/document

### Response samples

- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Dashboards/operation/applyDashboardDocument)Apply a dashboard document

Replaces this dashboard with the submitted Tableau XML and leaves other sheets unchanged. The XML is checked only to confirm it is well formed, and it overwrites a concurrent edit of the same sheet.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema:

application/xmltext/xmlapplication/xml

required

Tableau XML for this dashboard, alone or wrapped in a workbook. Other sheets in the file are ignored. The dashboard must use datasources already in the open workbook.

string

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**409**

The request conflicts with the current state of the workbook or the application. The code field identifies the specific conflict. The code is operation-failed and tableauErrorCode identifies the specific problem.

**415**

The request Content-Type is not accepted by this endpoint. Codes specific to this route: unsupported-content-type.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**422**

The request was well-formed but semantically invalid and could not be applied, such as a document whose structure the product rejects. The code field identifies the specific problem. The code is operation-failed and tableauErrorCode identifies the specific problem.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/dashboards/{id}/document

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards/{id}/document

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 409
- 415
- 421
- 422
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Dashboards/operation/exportDashboardImage)Export a dashboard image

Renders a single dashboard (resolved by id) as an image, returned inline as base64 or written to a caller-supplied file path.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="filePath" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">filePath</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Path to write the image to. Must be absolute and name a file; a directory, a trailing slash, or any &amp;#39;.&amp;#39;/&amp;#39;..&amp;#39; path segment is rejected with a 400. When set, the response projects this path instead of inline base64; when omitted, the image is returned as base64.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Path to write the image to. Must be absolute and name a file; a directory, a trailing slash, or any '.'/'..' path segment is rejected with a 400. When set, the response projects this path instead of inline base64; when omitted, the image is returned as base64.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="mimeType" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">mimeType</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Requested image MIME type (e.g. image/png, image/jpeg). The effective type is returned in the response.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Requested image MIME type (e.g. image/png, image/jpeg). The effective type is returned in the response.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**409**

The request conflicts with the current state of the workbook or the application. The code field identifies the specific conflict. The code is operation-failed and tableauErrorCode identifies the specific problem.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/dashboards/{id}/image

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards/{id}/image

### Response samples

- 200
- 202
- 400
- 401
- 404
- 409
- 421
- 500
- 503

Content type

application/json

Copy

`{  - "filePath": "string", - "effectiveMimeType": "string", - "width": 0, - "height": 0  }`

## [](#tag/Dashboards/operation/deleteDashboard)Delete a dashboard

Deletes a single dashboard by id. Deleting the workbook's last visible sheet is a no-op.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/dashboards/{id}:delete

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards/{id}:delete

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Dashboards/operation/pauseDashboardAutoUpdates)Pause dashboard auto-updates

Pauses automatic query execution for a dashboard so several edits can be batched before the next refresh.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/dashboards/{id}:pauseAutoUpdates

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards/{id}:pauseAutoUpdates

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Dashboards/operation/refreshDashboardNow)Refresh dashboard now

Refreshes every worksheet on the dashboard's current layout without changing the active sheet. A worksheet that fails does not undo the ones that succeeded.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled. Codes specific to this route: operation-pending.

post/v0/workbook/dashboards/{id}:refreshNow

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards/{id}:refreshNow

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string",     - "outcome": "COMPLETE",     - "refreshed": [                  - {                          - "worksheetId": "string",             - "worksheetName": "string"                          }                  ],     - "failed": [                  - {                          - "worksheetId": "string",             - "worksheetName": "string",             - "code": "string",             - "message": "string"                          }                  ]          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Dashboards/operation/reloadDashboardExtensions)Reload dashboard extensions

Reloads every extension on the dashboard. Succeeds with nothing to do when the dashboard has no extension.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/dashboards/{id}:reloadExtensions

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards/{id}:reloadExtensions

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Dashboards/operation/renameDashboard)Rename a dashboard

Renames a dashboard identified by id.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="name" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">name</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The new name of the sheet.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The new name of the sheet.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/dashboards/{id}:rename

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards/{id}:rename

### Request samples

- Payload

Content type

application/json

Copy

`{  - "name": "string"  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Dashboards/operation/resumeDashboardAutoUpdates)Resume dashboard auto-updates

Resumes automatic query execution for a dashboard.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/dashboards/{id}:resumeAutoUpdates

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards/{id}:resumeAutoUpdates

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Dashboards/operation/addDashboard)Add a blank dashboard

Creates a single blank dashboard with a generated name. Any request body is ignored.

##### Authorizations:

_bearerAuth_

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="index" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">index</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">integer</span></div> <div><div html="<p>Tab position for the new sheet, starting at 0. Omit it to add the sheet at the end.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Tab position for the new sheet, starting at 0. Omit it to add the sheet at the end.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/dashboards:new

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/dashboards:new

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

# [](#tag/Datasources)Datasources

With Datasources operations, you can:

- [Refresh a datasource's data](#operation/refreshData)
- [Refresh a datasource extract](#operation/refreshExtract)

## [](#tag/Datasources/operation/refreshData)Refresh a datasource's data

Refreshes live data for the datasource named by id. This does not refresh an extract. A datasource with nothing to refresh finishes successfully.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: datasource-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/datasources/{id}:refreshData

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/datasources/{id}:refreshData

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Datasources/operation/refreshExtract)Refresh a datasource extract

Refreshes the extract for the datasource named by id. The refresh is incremental when the extract is set up that way. Set isFullRefresh to force a full refresh. A datasource with no extract finishes successfully.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

optional

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="isFullRefresh" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">isFullRefresh</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">boolean</span></div> <div><div html="<p>Force a full refresh instead of an incremental one. Defaults to false: incremental when the extract supports it, otherwise a full refresh.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Force a full refresh instead of an incremental one. Defaults to false: incremental when the extract supports it, otherwise a full refresh.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: datasource-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/datasources/{id}:refreshExtract

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/datasources/{id}:refreshExtract

### Request samples

- Payload

Content type

application/json

Copy

`{  - "isFullRefresh": true  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

# [](#tag/Operations)Operations

With Operations, you can:

- [List in-flight and recently-completed async operations](#operation/listOperations)
- [Get a single async operation](#operation/getOperation)

## [](#tag/Operations/operation/listOperations)List operations

Lists in-flight and recently-completed async operations.

##### Authorizations:

_bearerAuth_

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="state" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">state</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Return only operations in this state (an OperationState value); an unrecognized value matches nothing.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Return only operations in this state (an OperationState value); an unrecognized value matches nothing.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="kind" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">kind</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Return only operations of this command kind.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Return only operations of this command kind.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/operations

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/operations

### Response samples

- 200
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "operations": [          - {                  - "id": "string",         - "kind": "string",         - "state": "string",         - "createdAt": "string",         - "updatedAt": "string",         - "completedAt": "string",         - "uiSnapshotAvailable": true,         - "error": {                          - "code": "string",             - "message": "string",             - "tableauErrorCode": "string"                          },         - "result": {                          - "document": "string",             - "payloadVersion": "string"                          },         - "diagnostics": {                          - "worksheets": [                                  - {                                          - "worksheetId": "string",                     - "status": "complete",                     - "invalidFields": [                                                  - {                                                          - "fieldName": "string",                             - "fieldCaption": "string",                             - "shelf": "string",                             - "marksSpecificationId": "string",                             - "encodingType": "string",                             - "reason": "string"                                                          }                                                  ],                     - "message": "string"                                          }                                  ]                          },         - "warnings": [                          - {                                  - "code": "string",                 - "message": "string"                                  }                          ],         - "blockingWindows": [                          - {                                  - "objectName": "string",                 - "title": "string",                 - "className": "string",                 - "sessionId": "string",                 - "revision": 0,                 - "family": "qt",                 - "mode": "string",                 - "status": "preparing",                 - "messageText": "string",                 - "informativeText": "string",                 - "detailedText": "string",                 - "detailedTextTruncated": true,                 - "iconLevel": "string",                 - "buttons": [                                          - "string"                                          ],                 - "actions": [                                          - {                                                  - "kind": "button",                         - "label": "string",                         - "enabled": true,                         - "filters": [ ],                         - "selectedFilterId": "string",                         - "defaultFilterId": "string",                         - "minimumPaths": 0,                         - "maximumPaths": 0,                         - "overwriteConfirmationRequired": true,                         - "alphaSupported": true,                         - "printers": [ ],                         - "minimumPage": 0,                         - "maximumPage": 0,                         - "minimumCopies": 0,                         - "maximumCopies": 0,                         - "ranges": [ ],                         - "sheetScopes": [ ],                         - "supportsCollation": true,                         - "supportsPrintToFile": true,                         - "supportsExportSelection": true                                                  }                                          ]                                  }                          ],         - "progressWindows": [                          - {                                  - "objectName": "string",                 - "title": "string",                 - "className": "string",                 - "sessionId": "string",                 - "revision": 0,                 - "family": "qt",                 - "mode": "string",                 - "status": "preparing",                 - "messageText": "string",                 - "informativeText": "string",                 - "detailedText": "string",                 - "detailedTextTruncated": true,                 - "iconLevel": "string",                 - "buttons": [                                          - "string"                                          ],                 - "actions": [                                          - {                                                  - "kind": "button",                         - "label": "string",                         - "enabled": true,                         - "filters": [ ],                         - "selectedFilterId": "string",                         - "defaultFilterId": "string",                         - "minimumPaths": 0,                         - "maximumPaths": 0,                         - "overwriteConfirmationRequired": true,                         - "alphaSupported": true,                         - "printers": [ ],                         - "minimumPage": 0,                         - "maximumPage": 0,                         - "minimumCopies": 0,                         - "maximumCopies": 0,                         - "ranges": [ ],                         - "sheetScopes": [ ],                         - "supportsCollation": true,                         - "supportsPrintToFile": true,                         - "supportsExportSelection": true                                                  }                                          ]                                  }                          ]                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "uiSnapshotAvailable": true  }`

## [](#tag/Operations/operation/getOperation)Get an operation

Polls a single async operation by id until it reaches a terminal state.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: operation-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/operations/{id}

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/operations/{id}

### Response samples

- 200
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

# [](#tag/Service)Service

With Service operations, you can:

- [Get the OAuth protected-resource metadata](#operation/getOAuthProtectedResource)
- [Get the OpenAPI document](#operation/getOpenApi)
- [Get the API root and resource link map](#operation/getRoot)
- [Get capability matrix](#operation/getCapabilities)
- [Check API liveness](#operation/getHealth)

## [](#tag/Service/operation/getOAuthProtectedResource)Get protected-resource metadata

Returns the metadata clients use to authenticate to this API, including its resource URL and the supported bearer methods.

### Responses

**200**

Success.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

get/.well-known/oauth-protected-resource

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/.well-known/oauth-protected-resource

### Response samples

- 200
- 421
- 500

Content type

application/json

Copy

Expand all Collapse all

`{  - "resource": "string", - "bearer_methods_supported": [          - "string"          ]  }`

## [](#tag/Service/operation/getOpenApi)Get the OpenAPI document

Returns this API's OpenAPI document.

### Responses

**200**

Success.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

get/openapi.json

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/openapi.json

### Response samples

- 200
- 421
- 500

Content type

application/json

Copy

Expand all Collapse all

`{  - "openapi": "3.1.0", - "info": { }, - "servers": [ ], - "paths": { }, - "components": { }, - "security": [ ]  }`

## [](#tag/Service/operation/getRoot)Get the API root

Returns the API and application version strings together with a link map that points to the available top-level resources.

### Responses

**200**

Success.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled. Codes specific to this route: api-disabled.

get/v0/

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/

### Response samples

- 200
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "apiVersion": "string", - "applicationVersion": "string", - "links": {          - "property1": "string",     - "property2": "string"          }  }`

## [](#tag/Service/operation/getCapabilities)Get capability matrix

Returns the operations this API version supports, and whether each one needs a signed-in server.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/capabilities

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/capabilities

### Response samples

- 200
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "capabilities": {          - "property1": {                  - "requiresServer": true                  },     - "property2": {                  - "requiresServer": true                  }          }  }`

## [](#tag/Service/operation/getHealth)Check API liveness

Returns a liveness probe result that confirms the External Client API is running and able to serve requests.

### Responses

**200**

Success.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled. Codes specific to this route: api-disabled.

get/v0/health

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/health

### Response samples

- 200
- 421
- 500
- 503

Content type

application/json

Copy

`{  - "status": "OK"  }`

# [](#tag/Storyboards)Storyboards

With Storyboards operations, you can:

- [List the storyboards in the open workbook](#operation/listStoryboards)
- [Get a single storyboard's metadata](#operation/getStoryboard)
- [Get a storyboard as Tableau XML](#operation/getStoryboardDocument)
- [Apply a storyboard document](#operation/applyStoryboardDocument)
- [Export a storyboard image](#operation/exportStoryboardImage)
- [Delete a storyboard](#operation/deleteStoryboard)
- [Refresh storyboard now](#operation/refreshStoryboardNow)
- [Rename a storyboard](#operation/renameStoryboard)
- [Add a blank storyboard](#operation/addStoryboard)

## [](#tag/Storyboards/operation/listStoryboards)List storyboards

Lists the storyboards contained in the open workbook.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/storyboards

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/storyboards

### Response samples

- 200
- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "storyboards": [          - {                  - "type": "string",         - "id": "string",         - "name": "string",         - "hidden": true,         - "isActiveSheet": true,         - "index": 0,         - "storyPointCount": 0                  }          ]  }`

## [](#tag/Storyboards/operation/getStoryboard)Get a storyboard

Returns the metadata for a single storyboard in the open workbook identified by its id.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/storyboards/{id}

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/storyboards/{id}

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

`{  - "type": "string", - "id": "string", - "name": "string", - "hidden": true, - "isActiveSheet": true, - "index": 0, - "storyPointCount": 0  }`

## [](#tag/Storyboards/operation/getStoryboardDocument)Get a storyboard document

Returns the storyboard as Tableau XML.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/storyboards/{id}/document

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/storyboards/{id}/document

### Response samples

- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Storyboards/operation/applyStoryboardDocument)Apply a storyboard document

Replaces this storyboard with the submitted Tableau XML and leaves other sheets unchanged. The XML is checked only to confirm it is well formed, and it overwrites a concurrent edit of the same sheet.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema:

application/xmltext/xmlapplication/xml

required

Tableau XML for this storyboard, alone or wrapped in a workbook. Other sheets in the file are ignored. The storyboard must use datasources already in the open workbook.

string

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**409**

The request conflicts with the current state of the workbook or the application. The code field identifies the specific conflict. The code is operation-failed and tableauErrorCode identifies the specific problem.

**415**

The request Content-Type is not accepted by this endpoint. Codes specific to this route: unsupported-content-type.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**422**

The request was well-formed but semantically invalid and could not be applied, such as a document whose structure the product rejects. The code field identifies the specific problem. The code is operation-failed and tableauErrorCode identifies the specific problem.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/storyboards/{id}/document

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/storyboards/{id}/document

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 409
- 415
- 421
- 422
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Storyboards/operation/exportStoryboardImage)Export a storyboard image

Renders a storyboard's active story point (resolved by id) as an image, returned inline as base64 or written to a caller-supplied file path.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="filePath" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">filePath</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Path to write the image to. Must be absolute and name a file; a directory, a trailing slash, or any &amp;#39;.&amp;#39;/&amp;#39;..&amp;#39; path segment is rejected with a 400. When set, the response projects this path instead of inline base64; when omitted, the image is returned as base64.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Path to write the image to. Must be absolute and name a file; a directory, a trailing slash, or any '.'/'..' path segment is rejected with a 400. When set, the response projects this path instead of inline base64; when omitted, the image is returned as base64.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="mimeType" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">mimeType</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Requested image MIME type (e.g. image/png, image/jpeg). The effective type is returned in the response.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Requested image MIME type (e.g. image/png, image/jpeg). The effective type is returned in the response.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**409**

The request conflicts with the current state of the workbook or the application. The code field identifies the specific conflict. The code is operation-failed and tableauErrorCode identifies the specific problem.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/storyboards/{id}/image

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/storyboards/{id}/image

### Response samples

- 200
- 202
- 400
- 401
- 404
- 409
- 421
- 500
- 503

Content type

application/json

Copy

`{  - "filePath": "string", - "effectiveMimeType": "string", - "width": 0, - "height": 0  }`

## [](#tag/Storyboards/operation/deleteStoryboard)Delete a storyboard

Deletes a single storyboard by id. Deleting the workbook's last visible sheet is a no-op.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/storyboards/{id}:delete

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/storyboards/{id}:delete

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Storyboards/operation/refreshStoryboardNow)Refresh storyboard now

Refreshes the current story point without changing the active sheet or story point. A worksheet that fails does not undo the ones that succeeded.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled. Codes specific to this route: operation-pending.

post/v0/workbook/storyboards/{id}:refreshNow

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/storyboards/{id}:refreshNow

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string",     - "outcome": "COMPLETE",     - "refreshed": [                  - {                          - "worksheetId": "string",             - "worksheetName": "string"                          }                  ],     - "failed": [                  - {                          - "worksheetId": "string",             - "worksheetName": "string",             - "code": "string",             - "message": "string"                          }                  ]          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Storyboards/operation/renameStoryboard)Rename a storyboard

Renames a storyboard identified by id.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="name" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">name</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The new name of the sheet.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The new name of the sheet.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/storyboards/{id}:rename

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/storyboards/{id}:rename

### Request samples

- Payload

Content type

application/json

Copy

`{  - "name": "string"  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Storyboards/operation/addStoryboard)Add a blank storyboard

Creates a single blank storyboard with a generated name. Any request body is ignored.

##### Authorizations:

_bearerAuth_

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="index" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">index</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">integer</span></div> <div><div html="<p>Tab position for the new sheet, starting at 0. Omit it to add the sheet at the end.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Tab position for the new sheet, starting at 0. Omit it to add the sheet at the end.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/storyboards:new

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/storyboards:new

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

# [](#tag/Workbook)Workbook

With Workbook operations, you can:

- [Get the open workbook's metadata and sheet inventory](#operation/getWorkbook)
- [List the datasources the workbook uses](#operation/listWorkbookDatasources)
- [Get a workbook datasource](#operation/getWorkbookDatasource)
- [Get a datasource document](#operation/getDatasourceDocument)
- [Apply a datasource document](#operation/applyDatasourceDocument)
- [List datasource logical tables](#operation/listDatasourceLogicalTables)
- [Get datasource logical table data](#operation/getDatasourceLogicalTableData)
- [Validate datasource calculated field](#operation/validateDatasourceCalculatedField)
- [Get workbook diagnostics](#operation/getWorkbookDiagnostics)
- [Get the workbook as Tableau XML](#operation/getWorkbookDocument)
- [Apply a workbook document](#operation/applyWorkbookDocument)
- [Validate a workbook document](#operation/validateWorkbookDocument)
- [List workbook extensions](#operation/getWorkbookExtensions)
- [Close workbook](#operation/closeWorkbook)
- [Export the workbook](#operation/exportWorkbook)
- [Go to a sheet](#operation/goToSheet)
- [Redo the last undone change](#operation/redo)
- [Save the workbook](#operation/saveWorkbook)
- [Undo the last change](#operation/undo)

## [](#tag/Workbook/operation/getWorkbook)Get the open workbook

Returns the metadata and sheet inventory of the workbook currently open in Tableau Studio, or a 404 response when no workbook is open.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook

### Response samples

- 200
- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "title": "string", - "location": "string", - "unsavedChanges": true, - "worksheets": [          - {                  - "type": "string",         - "id": "string",         - "name": "string",         - "hidden": true,         - "isActiveSheet": true,         - "index": 0,         - "isAutoUpdatesPaused": true,         - "datasources": [                          - "string"                          ]                  }          ], - "dashboards": [          - {                  - "type": "string",         - "id": "string",         - "name": "string",         - "hidden": true,         - "isActiveSheet": true,         - "index": 0,         - "isAutoUpdatesPaused": true,         - "containedSheets": [                          - "string"                          ]                  }          ], - "storyboards": [          - {                  - "type": "string",         - "id": "string",         - "name": "string",         - "hidden": true,         - "isActiveSheet": true,         - "index": 0,         - "storyPointCount": 0                  }          ]  }`

## [](#tag/Workbook/operation/listWorkbookDatasources)List workbook datasources

Lists the datasources that the open workbook uses.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/datasources

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/datasources

### Response samples

- 200
- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "datasources": [          - {                  - "type": "string",         - "id": "string",         - "luid": "string",         - "name": "string",         - "caption": "string",         - "isExtract": true,         - "hasDownloadFilePermission": true                  }          ]  }`

## [](#tag/Workbook/operation/getWorkbookDatasource)Get a workbook datasource

Returns metadata for a single datasource by its URL-encoded inventory id.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: datasource-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/datasources/{id}

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/datasources/{id}

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

`{  - "type": "string", - "id": "string", - "luid": "string", - "name": "string", - "caption": "string", - "isExtract": true, - "hasDownloadFilePermission": true  }`

## [](#tag/Workbook/operation/getDatasourceDocument)Get a datasource document

Returns the datasource as Tableau XML.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: datasource-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/datasources/{id}/document

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/datasources/{id}/document

### Response samples

- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Workbook/operation/applyDatasourceDocument)Apply a datasource document

Replaces this datasource with the submitted Tableau XML and leaves other datasources and sheets unchanged. The XML must contain that one datasource.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema:

application/xmltext/xmlapplication/xml

required

Tableau XML for this datasource. The file must contain exactly one datasource, and its internal name must match the id.

string

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: datasource-not-found.

**409**

The request conflicts with the current state of the workbook or the application. The code field identifies the specific conflict. The code is operation-failed and tableauErrorCode identifies the specific problem.

**415**

The request Content-Type is not accepted by this endpoint. Codes specific to this route: unsupported-content-type.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**422**

The request was well-formed but semantically invalid and could not be applied, such as a document whose structure the product rejects. The code field identifies the specific problem. The code is operation-failed and tableauErrorCode identifies the specific problem.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/datasources/{id}/document

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/datasources/{id}/document

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 409
- 415
- 421
- 422
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Workbook/operation/listDatasourceLogicalTables)List datasource logical tables

Returns the logical tables in the datasource, with each table's id and caption.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: datasource-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/datasources/{id}/logicalTables

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/datasources/{id}/logicalTables

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "tables": [          - {                  - "id": "string",         - "caption": "string"                  }          ]  }`

## [](#tag/Workbook/operation/getDatasourceLogicalTableData)Get datasource logical table data

Returns rows from one logical table in the datasource.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="logicalTableId" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">logicalTableId</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Id of the logical table. Use single-table-id-sentinel when there is only one table.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Id of the logical table. Use single-table-id-sentinel when there is only one table.</p>
</div></div></div></td></tr></tbody></table>

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="maxRows" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">maxRows</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">integer</span></div> <div><div html="<p>Maximum number of rows to return.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Maximum number of rows to return.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="columnsToIncludeByFieldName" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">columnsToIncludeByFieldName</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY">Array of </span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">strings</span></div> <div><div html="<p>Field names that limit which columns are returned.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Field names that limit which columns are returned.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: datasource-not-found, logical-table-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/datasources/{id}/logicalTables/{logicalTableId}/data

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/datasources/{id}/logicalTables/{logicalTableId}/data

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "columns": [          - {                  - "name": "string",         - "dataType": "string"                  }          ], - "rows": [          - [                  - 0                  ]          ]  }`

## [](#tag/Workbook/operation/validateDatasourceCalculatedField)Validate datasource calculated field

Checks a calculated-field formula on the datasource without creating or changing a field. Omit the field name to check a new formula. Set it to check an edit of an existing field.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="formula" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">formula</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span><span> <span class="sc-gUjWJS sc-cmfnrN itHPsH iOjfOC"> <!-- -->non-empty<!-- --> </span></span></div> <div><div html="<p>The calculated-field formula text to validate.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The calculated-field formula text to validate.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="caption" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">caption</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span><span> <span class="sc-gUjWJS sc-cmfnrN itHPsH iOjfOC"> <!-- -->non-empty<!-- --> </span></span></div> <div><div html="<p>Caption the field would use. A blank or duplicate caption is an error.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Caption the field would use. A blank or duplicate caption is an error.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="fieldName" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">fieldName</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span><span> <span class="sc-gUjWJS sc-cmfnrN itHPsH iOjfOC"> <!-- -->non-empty<!-- --> </span></span></div> <div><div html="<p>Internal name of an existing calculated field to edit, as [datasource].[field]. Omit it to check a new field.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Internal name of an existing calculated field to edit, as [datasource].[field]. Omit it to check a new field.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: datasource-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/datasources/{id}:validateCalculatedField

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/datasources/{id}:validateCalculatedField

### Request samples

- Payload

Content type

application/json

Copy

`{  - "formula": "string", - "caption": "string", - "fieldName": "string"  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "isValid": true, - "errors": [          - {                  - "position": 0,         - "length": 0,         - "message": "string"                  }          ], - "isAggregate": true, - "dataType": "string"  }`

## [](#tag/Workbook/operation/getWorkbookDiagnostics)Get workbook diagnostics

Checks the fields used on each worksheet and reports any that are invalid. This check does not run the query.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/diagnostics

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/diagnostics

### Response samples

- 200
- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "worksheets": [          - {                  - "worksheetId": "string",         - "status": "complete",         - "invalidFields": [                          - {                                  - "fieldName": "string",                 - "fieldCaption": "string",                 - "shelf": "string",                 - "marksSpecificationId": "string",                 - "encodingType": "string",                 - "reason": "string"                                  }                          ],         - "message": "string"                  }          ]  }`

## [](#tag/Workbook/operation/getWorkbookDocument)Get the workbook document

Returns the open workbook as Tableau XML.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/document

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/document

### Response samples

- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Workbook/operation/applyWorkbookDocument)Apply a workbook document

Replaces the open workbook with the submitted Tableau XML. The XML is checked only to confirm it is well formed. Sheets left out of the XML are deleted.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema:

application/xmltext/xmlapplication/xml

required

The workbook as Tableau XML.

string

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**415**

The request Content-Type is not accepted by this endpoint. Codes specific to this route: unsupported-content-type.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**422**

The request was well-formed but semantically invalid and could not be applied, such as a document whose structure the product rejects. The code field identifies the specific problem. The code is operation-failed and tableauErrorCode identifies the specific problem.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/document

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/document

### Response samples

- 200
- 202
- 400
- 401
- 403
- 415
- 421
- 422
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Workbook/operation/validateWorkbookDocument)Validate a workbook document

Checks the submitted Tableau XML and reports problems without changing the open workbook.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema:

application/xmltext/xmlapplication/xml

required

The workbook as Tableau XML.

string

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**415**

The request Content-Type is not accepted by this endpoint. Codes specific to this route: unsupported-content-type.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/document:validate

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/document:validate

### Response samples

- 200
- 202
- 400
- 401
- 403
- 415
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "isValid": true, - "issues": [          - {                  - "severity": "string",         - "message": "string",         - "line": 0,         - "column": 0,         - "element": "string"                  }          ]  }`

## [](#tag/Workbook/operation/getWorkbookExtensions)List workbook extensions

Returns the extensions placed on sheets in the open workbook.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/extensions

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/extensions

### Response samples

- 200
- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "extensions": [          - {                  - "instanceId": "string",         - "sheet": {                          - "id": "string",             - "kind": "worksheet"                          },         - "extension": {                          - "id": "string",             - "version": "string",             - "url": "string"                          },         - "packagePath": "string"                  }          ]  }`

## [](#tag/Workbook/operation/closeWorkbook)Close workbook

Closes the open workbook. Studio asks to save when there are unsaved changes.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook:close

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook:close

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Workbook/operation/exportWorkbook)Export the workbook

Exports the open workbook to a file and leaves the open workbook unchanged. format is pdf, powerpoint, packaged-workbook, or prior-version. For prior-version, also send targetVersion, such as 2024.1. The export writes only to filePath.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="filePath" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">filePath</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Absolute path to write the export to. Its extension must match format: .pdf for pdf, .pptx for powerpoint, .twbx for packaged-workbook, and .twb or .twbx for prior-version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Absolute path to write the export to. Its extension must match format: .pdf for pdf, .pptx for powerpoint, .twbx for packaged-workbook, and .twb or .twbx for prior-version.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="format" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">format</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div><div><span class="sc-gUjWJS itHPsH"> <!-- -->Enum<!-- -->:</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"pdf"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"powerpoint"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"packaged-workbook"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"prior-version"</span> </div> <div><div html="<p>The export format that selects what file to produce. Only the listed values are accepted; any other value is rejected with a 400.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The export format that selects what file to produce. Only the listed values are accepted; any other value is rejected with a 400.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="targetVersion" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">targetVersion</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Required when format is prior-version: the customer-facing Tableau release to down-save to (e.g. &amp;quot;2024.1&amp;quot;). Ignored for other formats.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Required when format is prior-version: the customer-facing Tableau release to down-save to (e.g. "2024.1"). Ignored for other formats.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body, unsupported-file-type, unsupported-target-version.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook:exportAs

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook:exportAs

### Request samples

- Payload

Content type

application/json

Copy

`{  - "filePath": "string", - "format": "pdf", - "targetVersion": "string"  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Workbook/operation/goToSheet)Go to a sheet

Makes the identified worksheet, dashboard, or storyboard the active sheet.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The identifier of the sheet to activate.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The identifier of the sheet to activate.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook:goToSheet

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook:goToSheet

### Request samples

- Payload

Content type

application/json

Copy

`{  - "id": "string"  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Workbook/operation/redo)Redo the last undone change

Reapplies the change most recently undone on the open workbook, equivalent to Edit > Redo.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook:redo

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook:redo

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Workbook/operation/saveWorkbook)Save the workbook

Saves the open workbook. Send filePath to save a copy, or omit it to save in place. The path must end in .twb or .twbx. A workbook that has never been saved, and has no filePath, opens the Save As dialog.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

optional

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="filePath" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">filePath</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Path to save a copy to. It must end in .twb or .twbx. Omit it, or send an empty value, to save in place.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Path to save a copy to. It must end in .twb or .twbx. Omit it, or send an empty value, to save in place.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body, unsupported-file-type.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook:save

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook:save

### Request samples

- Payload

Content type

application/json

Copy

`{  - "filePath": "string"  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Workbook/operation/undo)Undo the last change

Reverses the most recent change to the open workbook, equivalent to Edit > Undo.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook:undo

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook:undo

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

# [](#tag/Worksheets)Worksheets

With Worksheets operations, you can:

- [List the worksheets in the open workbook](#operation/listWorksheets)
- [Get a single worksheet's metadata](#operation/getWorksheet)
- [Get worksheet diagnostics](#operation/getWorksheetDiagnostics)
- [Get a worksheet as Tableau XML](#operation/getWorksheetDocument)
- [Apply a worksheet document](#operation/applyWorksheetDocument)
- [Export a worksheet image](#operation/exportWorksheetImage)
- [List a worksheet's logical tables](#operation/listWorksheetLogicalTables)
- [Get a worksheet's underlying data](#operation/getWorksheetUnderlyingData)
- [List worksheet Show Me options](#operation/getWorksheetShowMeOptions)
- [Get a worksheet's summary data](#operation/getWorksheetSummaryData)
- [Delete a worksheet](#operation/deleteWorksheet)
- [Pause worksheet auto-updates](#operation/pauseWorksheetAutoUpdates)
- [Refresh worksheet now](#operation/refreshWorksheetNow)
- [Reload worksheet extension](#operation/reloadWorksheetExtension)
- [Rename a worksheet](#operation/renameWorksheet)
- [Resume worksheet auto-updates](#operation/resumeWorksheetAutoUpdates)
- [Apply Show Me to a worksheet](#operation/showMeWorksheet)
- [Sort a worksheet](#operation/sortWorksheet)
- [Add a blank worksheet](#operation/addWorksheet)

## [](#tag/Worksheets/operation/listWorksheets)List worksheets

Lists the worksheets contained in the open workbook.

##### Authorizations:

_bearerAuth_

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/worksheets

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets

### Response samples

- 200
- 202
- 400
- 401
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "worksheets": [          - {                  - "type": "string",         - "id": "string",         - "name": "string",         - "hidden": true,         - "isActiveSheet": true,         - "index": 0,         - "isAutoUpdatesPaused": true,         - "datasources": [                          - "string"                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/getWorksheet)Get a worksheet

Returns the metadata for a single worksheet in the open workbook identified by its id.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/worksheets/{id}

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "type": "string", - "id": "string", - "name": "string", - "hidden": true, - "isActiveSheet": true, - "index": 0, - "isAutoUpdatesPaused": true, - "datasources": [          - "string"          ]  }`

## [](#tag/Worksheets/operation/getWorksheetDiagnostics)Get worksheet diagnostics

Checks the fields used on the worksheet and reports any that are invalid. This check does not run the query.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/worksheets/{id}/diagnostics

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}/diagnostics

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "worksheets": [          - {                  - "worksheetId": "string",         - "status": "complete",         - "invalidFields": [                          - {                                  - "fieldName": "string",                 - "fieldCaption": "string",                 - "shelf": "string",                 - "marksSpecificationId": "string",                 - "encodingType": "string",                 - "reason": "string"                                  }                          ],         - "message": "string"                  }          ]  }`

## [](#tag/Worksheets/operation/getWorksheetDocument)Get a worksheet document

Returns the worksheet as Tableau XML.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/worksheets/{id}/document

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}/document

### Response samples

- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/applyWorksheetDocument)Apply a worksheet document

Replaces this worksheet with the submitted Tableau XML and leaves other sheets unchanged. The XML is checked only to confirm it is well formed, and it overwrites a concurrent edit of the same sheet.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="X-Tableau-Effective-Payload-Version" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">X-Tableau-Effective-Payload-Version</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Reserved. The server accepts the header and ignores it. Documents use the running product version.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema:

application/xmltext/xmlapplication/xml

required

Tableau XML for this worksheet, alone or wrapped in a workbook. Other sheets in the file are ignored. The worksheet must use datasources already in the open workbook.

string

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**409**

The request conflicts with the current state of the workbook or the application. The code field identifies the specific conflict. The code is operation-failed and tableauErrorCode identifies the specific problem.

**415**

The request Content-Type is not accepted by this endpoint. Codes specific to this route: unsupported-content-type.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**422**

The request was well-formed but semantically invalid and could not be applied, such as a document whose structure the product rejects. The code field identifies the specific problem. The code is operation-failed and tableauErrorCode identifies the specific problem.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/worksheets/{id}/document

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}/document

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 409
- 415
- 421
- 422
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/exportWorksheetImage)Export a worksheet image

Renders a single worksheet (resolved by id) as an image, returned inline as base64 or written to a caller-supplied file path.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="filePath" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">filePath</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Path to write the image to. Must be absolute and name a file; a directory, a trailing slash, or any &amp;#39;.&amp;#39;/&amp;#39;..&amp;#39; path segment is rejected with a 400. When set, the response projects this path instead of inline base64; when omitted, the image is returned as base64.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Path to write the image to. Must be absolute and name a file; a directory, a trailing slash, or any '.'/'..' path segment is rejected with a 400. When set, the response projects this path instead of inline base64; when omitted, the image is returned as base64.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="mimeType" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">mimeType</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Requested image MIME type (e.g. image/png, image/jpeg). The effective type is returned in the response.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Requested image MIME type (e.g. image/png, image/jpeg). The effective type is returned in the response.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**409**

The request conflicts with the current state of the workbook or the application. The code field identifies the specific conflict. The code is operation-failed and tableauErrorCode identifies the specific problem.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/worksheets/{id}/image

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}/image

### Response samples

- 200
- 202
- 400
- 401
- 404
- 409
- 421
- 500
- 503

Content type

application/json

Copy

`{  - "filePath": "string", - "effectiveMimeType": "string", - "width": 0, - "height": 0  }`

## [](#tag/Worksheets/operation/listWorksheetLogicalTables)List worksheet logical tables

Lists the logical table ids and captions available for a worksheet's underlying data.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/worksheets/{id}/logicalTables

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}/logicalTables

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "tables": [          - {                  - "id": "string",         - "caption": "string"                  }          ]  }`

## [](#tag/Worksheets/operation/getWorksheetUnderlyingData)Get worksheet underlying data

Returns the underlying data for one logical table of a worksheet as JSON.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="logicalTableId" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">logicalTableId</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Id of the logical table. Use single-table-id-sentinel when there is only one table.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Id of the logical table. Use single-table-id-sentinel when there is only one table.</p>
</div></div></div></td></tr></tbody></table>

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="maxRows" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">maxRows</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">integer</span></div> <div><div html="<p>Maximum number of rows to return.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Maximum number of rows to return.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="ignoreAliases" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">ignoreAliases</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">boolean</span></div> <div><div html="<p>Ignored. Cell values are always the raw values.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Ignored. Cell values are always the raw values.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="ignoreSelection" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">ignoreSelection</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">boolean</span></div> <div><div html="<p>True to return all rows instead of the current selection.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>True to return all rows instead of the current selection.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="includeAllColumns" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">includeAllColumns</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">boolean</span></div> <div><div html="<p>True to include every column. Defaults to true.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>True to include every column. Defaults to true.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="columnsToIncludeByFieldName" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">columnsToIncludeByFieldName</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY">Array of </span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">strings</span></div> <div><div html="<p>Field names that limit which columns are returned.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Field names that limit which columns are returned.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found, logical-table-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/worksheets/{id}/logicalTables/{logicalTableId}/data

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}/logicalTables/{logicalTableId}/data

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "columns": [          - {                  - "name": "string",         - "dataType": "string"                  }          ], - "rows": [          - [                  - 0                  ]          ]  }`

## [](#tag/Worksheets/operation/getWorksheetShowMeOptions)List worksheet Show Me options

Returns the Show Me choices for the worksheet, and whether each choice applies.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="dataSource" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">dataSource</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Internal datasource name used to judge the Show Me options.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Internal datasource name used to judge the Show Me options.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="fieldsSelectedInSchemaViewer" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">fieldsSelectedInSchemaViewer</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY">Array of </span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">strings</span></div> <div><div html="<p>Field names used to judge the Show Me options. Repeat this parameter to keep their order.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Field names used to judge the Show Me options. Repeat this parameter to keep their order.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="selectionMode" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">selectionMode</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div><div><span class="sc-gUjWJS itHPsH"> <!-- -->Enum<!-- -->:</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"ambient"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"explicit"</span> </div> <div><div html="<p>How fields are selected. ambient uses the current selection. explicit uses the supplied fields.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>How fields are selected. ambient uses the current selection. explicit uses the supplied fields.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found, datasource-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/worksheets/{id}/showMe

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}/showMe

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "worksheet": {          - "id": "string",     - "name": "string"          }, - "options": [          - {                  - "showMeType": "text",         - "isApplicable": true,         - "vizHasRequiredFields": true,         - "dataSourceHasRequiredFields": true,         - "helpUrl": "string"                  }          ]  }`

## [](#tag/Worksheets/operation/getWorksheetSummaryData)Get worksheet summary data

Returns the worksheet's summary data as rows and columns.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="maxRows" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">maxRows</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">integer</span></div> <div><div html="<p>Maximum number of rows to return.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Maximum number of rows to return.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="ignoreAliases" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">ignoreAliases</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">boolean</span></div> <div><div html="<p>Ignored. Cell values are always the raw values.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Ignored. Cell values are always the raw values.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="ignoreSelection" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">ignoreSelection</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">boolean</span></div> <div><div html="<p>True to return all rows instead of the current selection.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>True to return all rows instead of the current selection.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="columnsToIncludeByFieldName" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">columnsToIncludeByFieldName</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY">Array of </span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">strings</span></div> <div><div html="<p>Field names that limit which columns are returned.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Field names that limit which columns are returned.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

get/v0/workbook/worksheets/{id}/summaryData

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}/summaryData

### Response samples

- 200
- 202
- 400
- 401
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "columns": [          - {                  - "name": "string",         - "dataType": "string"                  }          ], - "rows": [          - [                  - 0                  ]          ]  }`

## [](#tag/Worksheets/operation/deleteWorksheet)Delete a worksheet

Deletes a single worksheet by id. Deleting the workbook's last visible sheet is a no-op.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/worksheets/{id}:delete

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}:delete

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/pauseWorksheetAutoUpdates)Pause worksheet auto-updates

Pauses automatic query execution for a worksheet so several edits can be batched before the next refresh.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/worksheets/{id}:pauseAutoUpdates

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}:pauseAutoUpdates

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/refreshWorksheetNow)Refresh worksheet now

Refreshes the worksheet without changing the active sheet.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled. Codes specific to this route: operation-pending.

post/v0/workbook/worksheets/{id}:refreshNow

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}:refreshNow

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/reloadWorksheetExtension)Reload worksheet extension

Reloads the extension on the worksheet. Succeeds with nothing to do when the worksheet has no extension.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/worksheets/{id}:reloadExtension

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}:reloadExtension

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/renameWorksheet)Rename a worksheet

Renames a worksheet identified by id.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="name" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">name</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The new name of the sheet.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The new name of the sheet.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/worksheets/{id}:rename

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}:rename

### Request samples

- Payload

Content type

application/json

Copy

`{  - "name": "string"  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/resumeWorksheetAutoUpdates)Resume worksheet auto-updates

Resumes automatic query execution for a worksheet.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/worksheets/{id}:resumeAutoUpdates

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}:resumeAutoUpdates

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/showMeWorksheet)Apply Show Me to a worksheet

Applies a concrete Show Me visualization type to a worksheet using optional datasource and fully qualified selected-field context.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="showMeType" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">showMeType</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span><span class="sc-gUjWJS sc-jgraLO itHPsH iUxudT"> (<!-- -->ShowMeType<!-- -->) </span></div><div><span class="sc-gUjWJS itHPsH"> <!-- -->Enum<!-- -->:</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"text"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"heat"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"spot-table"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"bar-horiz"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"bar-stack"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"bar-side"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"bar-measure"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"o-line"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"qi-line"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"o-area"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"qi-area"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"circle"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"circle-side"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"gantt"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"scatter"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"scatter-matrix"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"histogram"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"maps"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"filled-maps"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"pies"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"dual-bar-line"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"dual-line"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"bullet"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"treemap"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"bubble"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"box-plot"</span> </div> <div><div html="<p>Show Me type to apply.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Show Me type to apply.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="dataSource" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">dataSource</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Optional internal datasource name used to resolve selected fields.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Optional internal datasource name used to resolve selected fields.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="fieldsSelectedInSchemaViewer" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">fieldsSelectedInSchemaViewer</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY">Array of </span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">strings</span></div> <div><div html="<p>Optional fully qualified encoded field names, each with at least a datasource and field component. An explicit empty array supplies an empty field selection; omission preserves ambient selection.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Optional fully qualified encoded field names, each with at least a datasource and field component. An explicit empty array supplies an empty field selection; omission preserves ambient selection.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found, datasource-not-found.

**409**

The request conflicts with the current state of the workbook or the application. The code field identifies the specific conflict. Codes specific to this route: show-me-not-applicable, show-me-unavailable.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/worksheets/{id}:showMe

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}:showMe

### Request samples

- Payload

Content type

application/json

Copy

Expand all Collapse all

`{  - "showMeType": "text", - "dataSource": "string", - "fieldsSelectedInSchemaViewer": [          - "string"          ]  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 409
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/sortWorksheet)Sort a worksheet

Applies a sort by field, direction, and type to a worksheet without opening the sort dialog.

##### Authorizations:

_bearerAuth_

##### path Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="id" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">id</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>The resource&amp;#39;s stable id as returned in its list or GET response, not its display name or caption.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>The resource's stable id as returned in its list or GET response, not its display name or caption.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

##### Request Body schema: application/json

required

<table class="sc-hIPBNq kHkWhD"><tbody><tr class=""><td kind="field" title="fieldName" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">fieldName</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Field to sort, as [Datasource caption].[field instance]. The plain column name does not match.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Field to sort, as [Datasource caption].[field instance]. The plain column name does not match.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="direction" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">direction</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div><div><span class="sc-gUjWJS itHPsH"> <!-- -->Enum<!-- -->:</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"asc"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"desc"</span> </div> <div><div html="<p>Sort direction; defaults to &amp;#39;asc&amp;#39; when omitted. Only the listed values are accepted; any other value is rejected with a 400.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Sort direction; defaults to 'asc' when omitted. Only the listed values are accepted; any other value is rejected with a 400.</p>
</div></div></div></td></tr><tr class=""><td kind="field" title="sortType" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">sortType</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div><div><span class="sc-gUjWJS itHPsH"> <!-- -->Enum<!-- -->:</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"data-source-order"</span> <span class="sc-gUjWJS sc-ldgOGP itHPsH cRxwgg">"alpha"</span> </div> <div><div html="<p>Sort type; defaults to &amp;#39;data-source-order&amp;#39; when omitted. Only the listed values are accepted; any other value is rejected with a 400.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Sort type; defaults to 'data-source-order' when omitted. Only the listed values are accepted; any other value is rejected with a 400.</p>
</div></div></div></td></tr><tr class="last"><td kind="field" title="clearSort" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">clearSort</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">boolean</span></div> <div><div html="<p>True to remove the current sort instead of applying one.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>True to remove the current sort instead of applying one.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-request-body.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**404**

The addressed resource does not exist. The code field distinguishes an unknown route from a valid resource with an unknown id. Codes specific to this route: sheet-not-found.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/worksheets/{id}:sort

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets/{id}:sort

### Request samples

- Payload

Content type

application/json

Copy

`{  - "fieldName": "string", - "direction": "asc", - "sortType": "data-source-order", - "clearSort": true  }`

### Response samples

- 200
- 202
- 400
- 401
- 403
- 404
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`

## [](#tag/Worksheets/operation/addWorksheet)Add a blank worksheet

Creates a single blank worksheet with a generated name. Any request body is ignored.

##### Authorizations:

_bearerAuth_

##### query Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="index" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">index</span></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">integer</span></div> <div><div html="<p>Tab position for the new sheet, starting at 0. Omit it to add the sheet at the end.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Tab position for the new sheet, starting at 0. Omit it to add the sheet at the end.</p>
</div></div></div></td></tr></tbody></table>

##### header Parameters

<table class="sc-hIPBNq kHkWhD"><tbody><tr class="last"><td kind="field" title="User-Agent" class="sc-hABBmJ sc-fHejqy cqoAxn hfWKVF"><span class="sc-ifyrAs hIHfpT"></span><span class="property-name">User-Agent</span><div class="sc-gUjWJS sc-eKzvBH itHPsH ciWJhv">required</div></td><td class="sc-blmEgr berbbf"><div><div><span class="sc-gUjWJS sc-kZOsHZ itHPsH iSyacY"></span><span class="sc-gUjWJS sc-iLXxbI itHPsH gfdSsP">string</span></div> <div><div html="<p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
" class="sc-iKOmoZ sc-cCzLxZ WVNwY jaVotg"><p>Names the calling client, for example my-client/1.2.0. A missing or empty value is rejected.</p>
</div></div></div></td></tr></tbody></table>

### Responses

**200**

Success.

**202**

The command is still running. The body is the pending operation. Poll the Location URL until it finishes. A failure found by polling is a completed operation with state FAILED, not an error status.

**400**

The request was malformed. The code field identifies the specific problem, such as a missing required header or an unreadable body. Codes specific to this route: invalid-query-parameter.

**401**

The bearer token was missing or invalid. The response carries a WWW-Authenticate challenge.

**403**

The request origin was not permitted.

**421**

The request Host header was not exactly 127.0.0.1: or localhost: for the bound port.

**500**

An unexpected error occurred.

**503**

The service is temporarily unavailable. The code field identifies the cause, such as api-disabled.

post/v0/workbook/worksheets:new

The bound port (pid)is published in the per-user discovery file.

http://127.0.0.1:<pid>/v0/workbook/worksheets:new

### Response samples

- 200
- 202
- 400
- 401
- 403
- 421
- 500
- 503

Content type

application/json

Copy

Expand all Collapse all

`{  - "id": "string", - "kind": "string", - "state": "string", - "createdAt": "string", - "updatedAt": "string", - "completedAt": "string", - "uiSnapshotAvailable": true, - "error": {          - "code": "string",     - "message": "string",     - "tableauErrorCode": "string"          }, - "result": {          - "document": "string",     - "payloadVersion": "string"          }, - "diagnostics": {          - "worksheets": [                  - {                          - "worksheetId": "string",             - "status": "complete",             - "invalidFields": [                                  - {                                          - "fieldName": "string",                     - "fieldCaption": "string",                     - "shelf": "string",                     - "marksSpecificationId": "string",                     - "encodingType": "string",                     - "reason": "string"                                          }                                  ],             - "message": "string"                          }                  ]          }, - "warnings": [          - {                  - "code": "string",         - "message": "string"                  }          ], - "blockingWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ], - "progressWindows": [          - {                  - "objectName": "string",         - "title": "string",         - "className": "string",         - "sessionId": "string",         - "revision": 0,         - "family": "qt",         - "mode": "string",         - "status": "preparing",         - "messageText": "string",         - "informativeText": "string",         - "detailedText": "string",         - "detailedTextTruncated": true,         - "iconLevel": "string",         - "buttons": [                          - "string"                          ],         - "actions": [                          - {                                  - "kind": "button",                 - "label": "string",                 - "enabled": true,                 - "filters": [ ],                 - "selectedFilterId": "string",                 - "defaultFilterId": "string",                 - "minimumPaths": 0,                 - "maximumPaths": 0,                 - "overwriteConfirmationRequired": true,                 - "alphaSupported": true,                 - "printers": [ ],                 - "minimumPage": 0,                 - "maximumPage": 0,                 - "minimumCopies": 0,                 - "maximumCopies": 0,                 - "ranges": [ ],                 - "sheetScopes": [ ],                 - "supportsCollation": true,                 - "supportsPrintToFile": true,                 - "supportsExportSelection": true                                  }                          ]                  }          ]  }`