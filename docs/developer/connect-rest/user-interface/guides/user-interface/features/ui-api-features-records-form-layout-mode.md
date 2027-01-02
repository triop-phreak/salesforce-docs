---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92c34f2457fdb9eaeaadac20bc0b1464908a956c4a95430a990c2cf179c75b5a
title: Form Factor, Layout Type, and Access Mode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/features/ui-api-features-records-form-layout-mode.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-form-layout-mode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d22f4bfbb5f7603eb084ae5fa2c225d91be7237b75325921e507372858f7d21d
products:
  - Salesforce Platform
---

# Form Factor, Layout Type, and Access Mode

When you get information about record, you can specify a display form factor, the record’s layout type, and the access mode (Create, Edit, or View).

Several User Interface API resources support parameters that change the response to include what your UI needs.

- `formFactor`—The layout display size for the record.

  - `Large`—(Default) Use this value to get a layout for desktop display size.
  - `Medium`—Use this value to get a layout for tablet display size.
  - `Small`—Use this value to get a layout for phone display size.

- `layoutType`—The layout type for the record.

  - `Compact`—Use this value to get a layout that contains a record’s key fields.
  - `Full`—(Default) Use this value to get a full layout.

- `mode`—The access mode for the record. This value determines which fields to get from a layout. Layouts have different fields for create, edit, and view modes. For example, formula fields are rendered in view mode, but not in create mode because they’re calculated at run time, like formulas in a spreadsheet.

  - `Create`—Use this mode if you intend to build UI that lets a user create a record. This mode is used by the `/ui-api/record-defaults/create/{apiName}` resource.
  - `Edit`—Use this mode if you intend to build UI that lets a user edit a record. This mode is used by the `/ui-api/record-defaults/clone/{recordId}` resource.
  - `View`—(Default) Use this mode to build UI that displays a record.
