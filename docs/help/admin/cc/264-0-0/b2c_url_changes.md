---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50d047674a71c11382d726294d775f997a2a94963a9b406931690732568ecb28
title: Automatic vs. Manual URL Redirects for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_url_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_url_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15285d567c0b3b3986a467436c00116fcc1e3b86e3037da19d06cea15a7a8ded
description: Consider the differences between automatic and manual redirects.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Automatic vs. Manual URL Redirects for B2C Commerce

Consider the differences between automatic and manual redirects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d50905e28">Type</th>
        <th class="slds-cell-wrap" scope="col" id="d50905e31">Feature</th>
        <th class="slds-cell-wrap" scope="col" id="d50905e34">Automatic Redirect</th>
        <th class="slds-cell-wrap" scope="col" id="d50905e37">Redirect Type</th>
        <th class="slds-cell-wrap" scope="col" id="d50905e40">Comments</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">Category</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Changing URL Rules Syntax</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive - redirects exist in case mappings were live on Production. URL
          Archive not available on Sandboxes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Manual Override</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Category ID Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">-</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User must set up manual redirect within <span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site</strong> | <strong class="uicontrol">SEO</strong> | <strong class="uicontrol">URL Redirects</strong></span>.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Category Name Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Append Trailing Slash to Category URLs (Catalog URLs)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Custom Replacement Rules</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">White-Space Replacement</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">Product</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Changing URL Rules Syntax</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Manual Override</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Use '-' as Product ID Separator Instead of '/' (unticked box to
          ticked)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Use '-' as Product ID Separator Instead of '/' (ticked box to
          unticked)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Custom Replacement Rules</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">White-Space Replacement</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Product ID Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">-</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User must set up manual redirect within <span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site</strong> | <strong class="uicontrol">SEO</strong> | <strong class="uicontrol">URL Redirects</strong></span>.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Product Name Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">Content</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Changing URL Rules Syntax</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Manual Override</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Use '-' as Content ID Separator Instead of '/' (unticked box to
          ticked)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Use '-' as Content ID Separator Instead of '/' (unticked box to
          ticked)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Custom Replacement Rules</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">White-Space Replacement</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Content ID Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">-</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User must set up manual redirect within<span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site</strong> | <strong class="uicontrol">SEO</strong> | <strong class="uicontrol">URL Redirects</strong></span>.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Content Name Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">Folder</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Changing URL Rules Syntax</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Manual Override</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Append Trailing Slash to Folder URLs (Folder URLs)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Custom Replacement Rules</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">White-Space Replacement</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Folder ID Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">-</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User must set up manual redirect within<span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site</strong> | <strong class="uicontrol">SEO</strong> | <strong class="uicontrol">URL Redirects</strong></span>. </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Folder Name Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">Pipeline</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Append Trailing Slash to Pipeline URLs (Pipeline Aliases)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">If “Perform Automatic Redirect” box is checked.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Changing Pipeline Alias</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">URL Archive</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">Search Refinement URL</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Refinement Attribute Order Change (<span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site</strong> | <strong class="uicontrol">SEO</strong> | <strong class="uicontrol">URL Rules</strong> | <strong class="uicontrol">Catalog/Folder URLs</strong> | <strong class="uicontrol">Enabled Category/Folder Search Refinements</strong></span>)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">Without URL Archive. Works on Sandbox.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Refinement Attribute Value Order Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">Without URL Archive. Works on Sandbox.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Refinement Attribute Naming Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">-</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User must set up manual redirect.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Refinement Value Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301 (Manual)</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">Merchant can create manual redirects by clicking App Launcher <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png" alt="App Launcher"></span>, and then selecting <span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site</strong> | <strong class="uicontrol">SEO</strong> | <strong class="uicontrol">URL Rules</strong> | <strong class="uicontrol">URL Search Refinements</strong></span> with snapshot (compares diff) feature in bulk.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Include or Exclude <em>Constant</em> in Search Refinement URL</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Include or Exclude Search Pipeline in URL Path</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Search Refinement Delimiter Change</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">-</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User must set up manual redirect.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">Hostname Aliases</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Duplicate Home URLs (resource, site-path, pipeline)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301 (Manual)</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User can create mapping via JSON script by clicking App Launcher <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png" alt="App Launcher"></span>, and then going to <span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site</strong> | <strong class="uicontrol">SEO</strong> | <strong class="uicontrol">Aliases</strong></span>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Hostname Redirect</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301 (Manual)</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User can create mapping via JSON script by clicking App Launcher <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png" alt="App Launcher"></span>, and then going to <span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site</strong> | <strong class="uicontrol">SEO</strong> | <strong class="uicontrol">Aliases</strong></span>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">URL Framework</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Switch from Long-URLs to Search-Friendly URL </td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">With 17.8 Release - Example: from <code>/on/ demandware.store/
                  [...]/default/Search- Show?cgid=electronics</code> to <code>/Electronics/
                  electronics,default,sc.html</code>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Change of Dynamic Text or Display Name within Search-Friendly URLs</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">Localization example: from <code>/Electronics/
                  electronics,de_DE,sc.html</code> to <code>/Elektrogeraete/
                  electronics,de_DE,sc.html</code>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Switch from Long-URLs or Search-Friendly URLs to Rule-Based Storefront URLs (<span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site Preferences</strong> | <strong class="uicontrol">Storefront URLs</strong></span>)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">Example: from <code>/on/ demandware.store/ [...]/default/Search-
                  Show?cgid=electronics</code> or <code>/Electronics/
                  electronics,default,sc.html</code> to <code>/electronics</code>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">Mappings / Redirect</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Create Static Mapping Rules (<span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site URLs</strong> | <strong class="uicontrol">Static Mappings</strong></span>)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301 (Manual)</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User can set up mappings for unknown URL requests.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Create Dynamic Mapping Rules (<span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site URLs</strong> | <strong class="uicontrol">Dynamic Mapping</strong></span>)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301 (Manual)</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User can set up mappings for unknown URL requests.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Define URL Redirects (<span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site URLs</strong> | <strong class="uicontrol">URL Redirects</strong></span>)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301/302/307 (Manual)</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User can set up redirect for known and unknown URL requests. Redirect type
          depends on user selection.<p>Locale segments are not part of the generated URL
            mapping and consequently not part of the archived mapping. </p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">Search Driven Redirects</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Setup Redirects for Search Phrases (<span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Search</strong> | <strong class="uicontrol">Search Redirects</strong></span>)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">No</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301 (Manual)</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">User can set up redirects for search keywords</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">&nbsp;</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">&nbsp;</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Type" headers="d50905e28">Other</td>
        <td class="slds-cell-wrap" data-label="Feature" headers="d50905e31">Enforce HTTPS URLs in Storefront <span class="menucascade"><strong class="uicontrol">(Merchant Tools</strong> | <strong class="uicontrol">Site Preferences</strong> | <strong class="uicontrol">Storefront URLs</strong></span>)</td>
        <td class="slds-cell-wrap" data-label="Automatic Redirect" headers="d50905e34">Yes</td>
        <td class="slds-cell-wrap" data-label="Redirect Type" headers="d50905e37">301</td>
        <td class="slds-cell-wrap" data-label="Comments" headers="d50905e40">Feature available on PRD / DEV only for instances on eCDN; With 17.8 Release.
          Solution for Akamai Connector with 18.1</td>
      </tr>
    </tbody></table>