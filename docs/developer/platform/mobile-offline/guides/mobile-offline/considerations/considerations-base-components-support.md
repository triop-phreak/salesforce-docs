---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37d74ac2f360893b1ace85c05af084acc6202c7c833d1fd9f801c5518854e54d
title: Base Components Support
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/considerations/considerations-base-components-support.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-base-components-support.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c43eab622e0dc513995f5c1f5c03f66546a492911860288a1345b444d4b7873
products:
  - Mobile App
---

# Base Components Support

Base components are described in the Lightning Web Components Reference. All components are reviewed for correct behavior in LWC Offline-enabled mobile apps.

The following table provides details for base components where support is incomplete or not available. Base components that are generally available but not listed here are supported.

- ![Limited Support](https://developer.salesforce.com/media/mobile-offline/icon_caution.png) — **Limited Support**. Can be used, but has known (and possibly unknown) issues.
- ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)— **Not Supported**. Doesn’t work, or shouldn’t be used.

<sfdocstbl><table>

<col>
</col>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Component
    </th>
    <th>
      Status
    </th>
    <th>
      Comments
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <code>lightning-combobox</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      Supported for use, but not mobile friendly.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-datatable</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png" alt="Not Supported" height="24" />
    </td>
    <td>
      This complex component was never designed for mobile use, and its behavior in mobile contexts is subject to change without notice.
      <p>
        See
        <a href="https://trailhead.salesforce.com/trailblazer-community/feed/0D54S00000HDhDwSAL">this post in the Trailblazer community</a>
        for sample code for a simplified, mobile-friendly data table.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-file-upload</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      The standard
      <code>lightning-file-upload</code>
      component has limitations with file size and sync queue handling in offline scenarios. For reliable file uploads, especially images, use the
      <code>unstable_createContentDocumentAndVersion</code>
      API from the
      <code>lightning/mobileCapabilities</code>
      module instead. See
      <a href="https://github.com/forcedotcom/LWC-Mobile-Samples/blob/main/projects/UploadAndAnnotateImages/force-app/main/default/lwc/imageCapture/imageCapture.js">this sample implementation</a>
      and the
      <a href="https://developer.salesforce.com/docs/component-library/bundle/lightning-file-upload/documentation">lightning-file-upload component documentation</a>
      for details.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-formatted-address</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      The static map feature only works in online mode. If a user is offline, an error message is displayed instead.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-formatted-date-time</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      Supported for en-US locale only.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-formatted-rich-text</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      URLs don’t open within a navigation view; external URLs work, but links to records don’t. Additionally, you can’t open any URL with a
      <code>target="_blank"</code>
      attribute.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-formatted-time</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      Supported for en-US locale only.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-formatted-url</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      URLs don’t open within a navigation view; external URLs work, but links to records don’t. Additionally, you can’t open any URL with a
      <code>target="_blank"</code>
      attribute.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-input</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      Supported for en-US locale only.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-input-address</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      The address lookup feature only works in online mode. If a user is offline, an error message is displayed instead.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-input-rich-text</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      Associated components,
      <code>lightning-rich-text-toolbar-button</code>
      and
      <code>lightning-rich-text-toolbar-button-group</code>
      , aren’t supported.
      <p>
        Image uploading within a rich text field isn’t supported.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-map</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      This component requires a connection to a mapping service, and can’t work while offline.
      <p>
        If users access this component while offline, an error message is displayed instead.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-pill</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      URLs don’t open within a navigation view; external URLs work, but links to records don’t.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-pill-container</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      URLs don’t open within a navigation view; external URLs work, but links to records don’t.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-record-form</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      <code>lightning-record-form</code>
      doesn’t work with draft records, that is, records created while offline. See
      <a href="https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations_wire_adapters_support.md#wire-adapter-considerations">Considerations for <code>getRecordUi</code></a>
      for an explanation of the limitations.
      <p>
        Lookup fields are read-only.
      </p>
      <p>
        Getters and setters aren’t supported in offline priming. In your custom components, make sure attributes passed to
        <code>lightning-record-form</code>
        are either hardcoded or have a simple API.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-record-edit-form</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      <code>lightning-record-edit-form</code>
      doesn’t work with draft records, that is, records created while offline. See
      <a href="https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations_wire_adapters_support.md#wire-adapter-considerations">Considerations for <code>getRecordUi</code></a>
      for an explanation of the limitations.
      <p>
        Lookup fields are read-only.
      </p>
      <p>
        Getters and setters aren’t supported in offline priming. In your custom components, make sure attributes passed to
        <code>lightning-record-edit-form</code>
        are either hardcoded or have a simple API.
      </p>
      <p>
        If the input field isn’t on the page layout, you must pass the field in using
        <code>optional-fields</code>
        .
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-record-view-form</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      <code>lightning-record-view-form</code>
      doesn’t work with draft records, that is, records created while offline. See
      <a href="https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations_wire_adapters_support.md#wire-adapter-considerations">Considerations for <code>getRecordUi</code></a>
      for an explanation of the limitations.
      <p>
        Getters and setters aren’t supported in offline priming. In your custom components, make sure attributes passed to
        <code>lightning-record-view-form</code>
        are either hardcoded or have a simple API.
      </p>
      <p>
        If the input field isn’t on the page layout, you must pass the field in using
        <code>optional-fields</code>
        .
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>lightning-record-picker</code>
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png" alt="Not Supported" height="24" />
    </td>
    <td>
       
    </td>
  </tr>
  <tr>
    <td>
      lightning-tab
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      Supported for use, but not mobile friendly.
    </td>
  </tr>
  <tr>
    <td>
      lightning-tabset
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_caution.png" alt="Limited Support" height="24" />
    </td>
    <td>
      Supported for use, but not mobile friendly.
    </td>
  </tr>
  <tr>
    <td>
      lightning-tree-grid
    </td>
    <td><image src="https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png" alt="Not Supported" height="24" />
    </td>
    <td>
       
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

## Other Component Considerations

Several localization and globalization issues affect various components. These issues generally affect formatting of dates, times, currencies, and numbers. They’re mostly irritating, but only cosmetic. However, a few can cause errors, most often due to incorrect processing of numbers with too many digits (15 or more digits) in them. If you encounter these issues, try rounding the number manually in JavaScript, to no more than 14 digits of precision, before passing it to a base component.

None of the `lightningsnapin-*` components are supported.

**See Also**

- [_Component Reference_](https://https://developer.salesforce.com/docs/component-library/overview/components)
