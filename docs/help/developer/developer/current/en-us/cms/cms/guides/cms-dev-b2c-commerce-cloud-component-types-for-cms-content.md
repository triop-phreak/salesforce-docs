---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8403bc821df62aca8a55723fc0f64c39f85f9849076eb8f693e2456c85976e5
title: B2C Commerce Cloud Component Types for CMS Content
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-b2c-commerce-cloud-component-types-for-cms-content.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-b2c-commerce-cloud-component-types-for-cms-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be7e734919f52cb39180901465bd32c5b20cc62d5d8207aba5fdbf1d6fce904f
products:
  - Salesforce CMS
---
# B2C Commerce Cloud Component Types for CMS Content

B2C Commerce Cloud uses components to display content. To include CMS content in components, define a new component type for each CMS content type. Each component type requires a definition file, a JavaScript file, and a template file.

## Definition File

The definition file specifies information about the component, such as the display name when you select the component in Page Designer.

To indicate that the component uses CMS content, create an object in the attribute_definitions array that defines the content type’s attributes. In that object, set the type field to `cms_record` and the editor_definition object’s `content_type` field to the name of the content type.

This sample definition file creates a component type for CMS content. The CMS content uses a custom content type called “Promotion.” The `attribute_definition_groups.id` field has a value of `cmsPromotion`, which is used in the JavaScript file to reference the CMS content in the component.

```javascript
{
    "name": "CMS Promotion Banner",
    "description": "Image, text overlay from CMS that links user to a B2C target using the markup editor",
    "group": "assets",
    "attribute_definition_groups": [{
            "id": "promotionContent",
            "name": "Promotion Content",
            "description": "The presentation of the promotion",
            "attribute_definitions": [{
                "id": "cmsPromotion",
                "name": "Promotion Content",
                "type": "cms_record",
                "required": true,
                "editor_definition": {
                    "content_type": "Promotion"
                }
            }]
        }
    ],
    "region_definitions": []
}

```

## JavaScript File

The JavaScript file makes the content available for use with the template. The imported content’s fields are available in the `context.content.{id_from_definition}.attributes` object. Replace _{id_from_definition}_ with the value from the definition file’s `attribute_definition_groups.id` property.

The template file uses a model object to access the content’s fields. To make the content’s fields accessible from the template, assign the content’s fields to the model.

This sample JavaScript file corresponds to the definition file sample. In the definition file, the `attribute_definition_groups.id` value is `cmsPromotion`, so the content’s fields are accessible as properties of the `context.content.cmsPromotion.attributes` object.

```javascript
"use strict";

var Template = require("dw/util/Template");
var HashMap = require("dw/util/HashMap");

/** Render logic for the assets.cmsPromotionBanner. */

module.exports.render = function (context) {
  var model = new HashMap();
  var content = context.content;

  if (content.cmsPromotion) {
    model.keys = content.cmsPromotion.attributes;
    model.bannerTitle = content.cmsPromotion.attributes.Title;
    model.bannerCopy = content.cmsPromotion.attributes.detailText;
    model.bannerImageSrc = content.cmsPromotion.attributes["Banner Image"].absURL;
    model.bannerImageAlt = content.cmsPromotion.attributes["Banner Alternative Text"];
    model.secondImageSrc = content.cmsPromotion.attributes["Second Image"].absURL;
    model.bannerImageAlt = content.cmsPromotion.attributes["Second Image Alternative Text"];
  }

  model.callToAction = {
    title: content.cmsPromotion.attributes.callToActionText,
    link: content.cmsPromotion.attributes.callToActionUrl,
  };

  return new Template("experience/components/assets/cmsPromotionBanner").render(model).text;
};
```

## Template File

The template file contains the HTML that determines how browsers display the component. In this file, use the `pdict` object to access the model for the content. All properties of the content model created in the JavaScript file are accessible as properties of the `pdict` object.

This sample template file corresponds with the other sample files.

```html
<div class="pt-3">
  <div class="container">
    <div class="card pt-3">
      <style>
        img.promo {
          max-width: 100%;
          max-height: 100%;
        }
      </style>
      <h3 class="card-title">
        <isprint value="${pdict.bannerTitle}" encoding="off" />
      </h3>
      <div class="card-body">
        <div class="">
          <img class="promo" src="${pdict.bannerImageSrc}" alt="${pdict.bannerImageAlt}" />
        </div>
        <p>
          <isprint value="${pdict.bannerCopy}" encoding="off" />
        </p>
        <div>
          <a class="btn btn-primary" href="${pdict.callToAction.link}">
            <isprint value="${pdict.callToAction.title}" encoding="off" />
          </a>
        </div>
      </div>
    </div>
  </div>
</div>
```

## See Also

- [_B2C Commerce Cloud_: Develop a Component Type to Use CMS Content](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/page_designer/b2c_cms_comp_type_banner.html)
- [Display CMS Content in B2C Commerce Cloud](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-display-cms-content-in-b2c-commerce-cloud.md)
