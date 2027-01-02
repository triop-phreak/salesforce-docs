---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 797adb9e318098ed86df14f117621112562b303e1a802af6ddc536b5cba41734
title: Class MediaFile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.content.MediaFile.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0c18f4754fb4391dbf40733a08b042624d32f4df30ba5d61d73c0d76e7d8766
products:
  - B2C Commerce
---

# Class MediaFile

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.content.MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md)

This class represents references to media content (such as images)
located within Commerce Cloud Digital or on external systems.


Parameter `transform`:


Some methods allow the specification of image transformation parameters. Image
transformation is only performed if the Dynamic Imaging Service (DIS) is available
for the Commerce Cloud Digital instance, otherwise a standard static content URL
is returned. The to-be-transformed image needs to be hosted on Commerce Cloud
Digital.


Image transformation parameters are specified as JavaScript object literal. They
are translated into URL parameters. See [Create Image Transformation URLs.](https://help.salesforce.com/s/articleView?id=cc.b2c\_creating\_image\_transformation\_urls.htm)


| Type of transformation | Parameters | Description |
| --- |--- |--- |
| Scale an image |           `scaleWidth`<br/>          `scaleHeight`<br/>          `scaleMode`       |           The `scaleWidth` and `scaleHeight` parameters          are both integers; setting one of these parameters triggers a          scaling operation. If both are provided, the one that scales the          image less is used to calculate the scale factor. The image is then          automatically cropped accord to the second dimension, with a          centered position of the cropped area. If the parameter would scale          the image larger, only this operation is applied, if the image          remains within acceptable pixel dimensions.<p/>           Note: `scaleMode` can only be used in combination with `scaleHeight` and `scaleWidth`.<p/>           The `scaleMode` parameter can be set to `cut`          or `fit`. The default `scaleMode` is          `cut`, the behavior of which is explained above. If you          specify `fit` as the `scaleMode`, the system          scales the image into the given box of dimensions while keeping the          aspect ratio (possibly resulting in a smaller image in one          dimension).       |
| Overlay an image |           `imageX`<br/>          `imageY`<br/>          `imageURI`       |           The `imageX` and `imageY` parameters are both          integers. Valid values for these parameters are 0 or greater.<p/>           Supported formats are `png`, `jpg`, `jp2`, and          `gif`.<p/>           The `imageURI` parameter can be set to the absolute path          of the overlaid image. The value of the `imageURI`          parameter must be given in proper URL encoding, and it cannot exceed          400 characters in length. The path may include query string          parameters, which supports dynamically generating the overlaid image          itself through this service; that is, the overlaid image can itself          be a transformed image.<p/>           If the overlaid image extends over the primary image's boundaries,          the overlaid image is cropped so that it fits directly over the          primary image.       |
| Crop an image |           `cropX`<br/>          `cropY`<br/>          `cropWidth`<br/>          `cropHeight`       |           The `cropX`, `cropY`, `cropWidth`,          `cropHeight` parameters are integers. All four parameters          must be specified to trigger a cropping operation.<p/>           Valid values for the `cropX` and `cropY`          parameters are 0 or greater. If the crop location defined by          `cropX` and `cropY` is outside the image area,          nothing is cropped.<p/>           Valid values for the `cropWidth` and          `cropHeight` parameters are 10 or greater. If the          `cropWidth` and `cropHeight` parameters          specify a size that is greater than the original image, the crop          area is reduced to the actual image area. If `cropWidth`          and `cropHeight` are 0 or less, no transformation is          applied.       |
| Format an image | `format` |           The `format` parameter specifies the target format of          image. Supported formats are `png`, `jpg`, `jp2`, and          `gif`. If no target format is specified, no format          conversion is performed.<p/>           The attribute value must reference the source image. Source image's          format is recognized by the file extension which must be          `tif`, `tiff`, `jpg`,          `jpeg`, `png`, or `gif`.<p/>           In the generated URL the file extension of the target format is used          in the URL path. This is to make sure the image is loaded from an          URL with a matching file extension. The source format is provided as          URL parameter.       |
| Adjust image compression quality | `quality` |           The `quality` parameter specifies a quality setting for `jpg` and `jp2` images,          and specifies the compression level for `png` images.<p/>           For `jpg` and `jp2` images, you can set values from 1–100 for the highest quality.          The default quality is 80. If you're not changing the default quality, you don't need to pass in a value.<p/>           For `png` images, the quality setting has no effect on the appearance of the `png`, since the compression is always lossless.          Instead you can use the quality setting to set the zlib compression level and filter-type for PNG images.          The tens digit sets the zlib compression level(1-9). The ones digit sets the filter type.<p/>           If the `png` setting is not present or set to 0, it uses a default value of 75.          If this setting is set to 100, it actually equals the quality setting 90.       |
| Adjust Metadata stripping | `strip` |           The `strip` parameter specifies if metadata like EXIF and color profiles is          stripped from the image during transformation.<p/>           Valid values for the `strip` parameter are between `true` and `false`.          The default is `true`       |
| Change background color | `bgcolor(color) or bgcolor(color+alpha)` |           The `bgcolor` parameter specifies the background color for images that support transparency          as well as JPEG images when being converted from a format that supports transparency.          Optionally, alpha setting for PNG images are also supported.<p/>           `bgcolor` expects a 6 digit hexadecimal value of RGB with an optional          two hexadecimal characters representing alpha value that determines transparency.<p/>           FF0000 = Red<p/>           FF000077 = Red with 50% transparency<p/>           Alpha values are optional. When the alpha value is omitted, the resulting color is opaque.          Alpha values are only valid when the image output format is PNG.       |


Example:

   The following code

   `var url = product.getImage('thumbnail', 0).getImageURL({scaleWidth: 100, format: 'jpg'});`

   will produce an image transformation URL like

   `http://<image server host name>/.../on/demandware.static/.../<path to image>/image.jpg?sw=100&sfrm=png`.



## Property Summary

| Property | Description |
| --- | --- |
| [URL](#url): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)` | Returns an URL to the referenced media file. |
| [absURL](#absurl): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)` | Returns an absolute URL to the referenced media file. |
| [alt](#alt): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the alternative text assigned to the media file in current  requests locale. |
| [httpURL](#httpurl): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)` | Returns an absolute URL to the referenced media file. |
| [httpsURL](#httpsurl): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)` | Returns an absolute URL to the referenced media file. |
| [title](#title): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the title assigned to the media file in current requests locale. |
| ~~[url](#url): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)~~ `(read-only)` | Returns an URL to the referenced media file. |
| [viewType](#viewtype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the view type annotation for the media file. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAbsImageURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#getabsimageurlobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns an URL to the referenced image file. |
| [getAbsURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#getabsurl)() | Returns an absolute URL to the referenced media file. |
| [getAlt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#getalt)() | Returns the alternative text assigned to the media file in current  requests locale. |
| [getHttpImageURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#gethttpimageurlobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns an URL to the referenced image file. |
| [getHttpURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#gethttpurl)() | Returns an absolute URL to the referenced media file. |
| [getHttpsImageURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#gethttpsimageurlobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns an URL to the referenced image file. |
| [getHttpsURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#gethttpsurl)() | Returns an absolute URL to the referenced media file. |
| [getImageURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#getimageurlobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns an URL to the referenced image file. |
| [getTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#gettitle)() | Returns the title assigned to the media file in current requests locale. |
| [getURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#geturl)() | Returns an URL to the referenced media file. |
| ~~[getUrl](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#geturl)()~~ | Returns an URL to the referenced media file. |
| [getViewType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#getviewtype)() | Returns the view type annotation for the media file. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### URL
- URL: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)`
  - : Returns an URL to the referenced media file. The
      returned URL is a relative URL.



---

### absURL
- absURL: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)`
  - : Returns an absolute URL to the referenced media file. The
      protocol for the reference is the current protocol of the current
      HTTP request.



---

### alt
- alt: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the alternative text assigned to the media file in current
      requests locale. If no alternative text was assigned or if no defaulting
      rule was defined, the method returns null.



---

### httpURL
- httpURL: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)`
  - : Returns an absolute URL to the referenced media file. The
      protocol is http.



---

### httpsURL
- httpsURL: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)`
  - : Returns an absolute URL to the referenced media file. The
      protocol is https.



---

### title
- title: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the title assigned to the media file in current requests locale.
      If no title was assigned or if no defaulting rule was defined, the
      method returns null.



---

### url
- ~~url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)~~ `(read-only)`
  - : Returns an URL to the referenced media file. The
      returned URL is a relative URL.


    **Deprecated:**
**warning:** Use [getURL()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#geturl) instead.

---

### viewType
- viewType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the view type annotation for the media file. The method returns
      null, if the media file has no view type annotation.



---

## Method Details

### getAbsImageURL(Object)
- getAbsImageURL(transform: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL to the referenced image file. Image transformation
      can be applied to the image. The protocol for the reference is the
      current protocol of the current HTTP request.
      
      Image transformation can only be applied to images that are hosted on
      Commerce Cloud Digital.


    **Parameters:**
    - transform - Object with transformation parameters (see class header)

    **Returns:**
    - an absolute URL to the referenced media file. The
      protocol for the reference is the current protocol of the current
      HTTP request. If the referenced media file is hosted externally,
      an URL to the external file is returned.



---

### getAbsURL()
- getAbsURL(): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an absolute URL to the referenced media file. The
      protocol for the reference is the current protocol of the current
      HTTP request.


    **Returns:**
    - an absolute URL to the referenced media file. The
      protocol for the reference is the current protocol of the current
      HTTP request.



---

### getAlt()
- getAlt(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the alternative text assigned to the media file in current
      requests locale. If no alternative text was assigned or if no defaulting
      rule was defined, the method returns null.


    **Returns:**
    - the alternative text annotated to this media file or null


---

### getHttpImageURL(Object)
- getHttpImageURL(transform: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL to the referenced image file. Image transformation
      can be applied to the image. The protocol is http.
      
      Image transformation can only be applied to images that are hosted on
      Commerce Cloud Digital.


    **Parameters:**
    - transform - Object with transformation parameters (see class header)

    **Returns:**
    - an absolute URL to the referenced media file. The
      protocol is http. If the referenced media file is hosted externally,
      an URL to the external file is returned.



---

### getHttpURL()
- getHttpURL(): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an absolute URL to the referenced media file. The
      protocol is http.


    **Returns:**
    - an absolute URL to the referenced media file. The
      protocol is http.



---

### getHttpsImageURL(Object)
- getHttpsImageURL(transform: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL to the referenced image file. Image transformation
      can be applied to the image. The protocol is https.
      
      Image transformation can only be applied to images that are hosted on
      Commerce Cloud Digital.


    **Parameters:**
    - transform - Object with transformation parameters (see class header)

    **Returns:**
    - an absolute URL to the referenced media file. The
      protocol is https. If the referenced media file is hosted externally,
      an URL to the external file is returned.



---

### getHttpsURL()
- getHttpsURL(): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an absolute URL to the referenced media file. The
      protocol is https.


    **Returns:**
    - an absolute URL to the referenced media file. The
      protocol is https.



---

### getImageURL(Object)
- getImageURL(transform: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL to the referenced image file. Image transformation
      can be applied to the image.
      
      Image transformation can only be applied to images that are hosted on
      Commerce Cloud Digital.


    **Parameters:**
    - transform - Object with transformation parameters (see class header)

    **Returns:**
    - an URL to the referenced media file. The
      returned URL is a relative URL. If the referenced media file is hosted
      externally, an URL to the external file is returned.



---

### getTitle()
- getTitle(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the title assigned to the media file in current requests locale.
      If no title was assigned or if no defaulting rule was defined, the
      method returns null.


    **Returns:**
    - the title annotated to this media file or null


---

### getURL()
- getURL(): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL to the referenced media file. The
      returned URL is a relative URL.


    **Returns:**
    - an URL to the referenced media file. The
      returned URL is a relative URL.



---

### getUrl()
- ~~getUrl(): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)~~
  - : Returns an URL to the referenced media file. The
      returned URL is a relative URL.


    **Returns:**
    - an URL to the referenced media file. The
      returned URL is a relative URL.


    **Deprecated:**
**warning:** Use [getURL()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md#geturl) instead.

---

### getViewType()
- getViewType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the view type annotation for the media file. The method returns
      null, if the media file has no view type annotation.


    **Returns:**
    - the view type annotated to this media file or null


---


