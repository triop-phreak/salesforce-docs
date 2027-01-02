---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21ab1373c90259e85fe6d2c163f8ed68f5f39d363323eaf9463b9d29f51069fe
title: Web Template HTML Classes and CSS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/templates/web-template-css.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/web-template-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2ff4411eaa6aff3ceb021be242ab85ab5a78cf5a89c4daea818c6183dd3039f
products:
  - Salesforce Personalization
---
# Web Template HTML Classes and CSS

Marketing Cloud Personalization web templates support any valid [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) styling for the target browsers of your website. It is good practice to prefix all classes with `evg-` so they do not conflict with styling already on your website.

This article lists suggested HTML class names prefixed with `evg-`, descriptions of their intended purposes, and examples of CSS styling. If you need more classes than the ones listed here, refer to [Bootstrap classes](https://getbootstrap.com/docs/4.5/getting-started/introduction/) for ideas.

## HTML Classes and CSS Styles

The following is a list of suggested HTML class names categorized by the website elements they target.

- [Web Template HTML Classes and CSS](#web-template-html-classes-and-css)
  - [HTML Classes and CSS Styles](#html-classes-and-css-styles)
    - [Jumbotron Classes](#jumbotron-classes)
      - [.evg-jumbotron](#evg-jumbotron)
      - [.evg-cta](#evg-cta)
    - [Product Recommendation Classes](#product-recommendation-classes)
      - [.evg-product-recommendations](#evg-product-recommendations)
      - [.evg-product-recommendation](#evg-product-recommendation)
      - [.evg-product-image](#evg-product-image)
      - [.evg-product-details](#evg-product-details)
      - [.evg-product-name](#evg-product-name)
      - [.evg-product-description](#evg-product-description)
      - [.evg-product-price](#evg-product-price)
      - [.evg-product-rating](#evg-product-rating)
      - [.evg-star-empty](#evg-star-empty)
      - [.evg-star-fill](#evg-star-fill)
    - [Content Recommendation Classes](#content-recommendation-classes)
      - [.evg-content-recommendations](#evg-content-recommendations)
      - [.evg-content-recommendation](#evg-content-recommendation)
      - [.evg-content-image](#evg-content-image)
      - [.evg-content-details](#evg-content-details)
      - [.evg-content-title](#evg-content-title)
      - [.evg-content-description](#evg-content-description)
    - [Form Classes](#form-classes)
      - [.evg-form](#evg-form)
      - [.evg-error-msg](#evg-error-msg)
      - [.evg-opt-out-msg](#evg-opt-out-msg)
      - [.evg-email](#evg-email)
    - [Modal Classes](#modal-classes)
      - [.evg-modal](#evg-modal)
      - [.evg-overlay](#evg-overlay)
    - [Popup Classes](#popup-classes)
      - [.evg-popup](#evg-popup)
      - [.evg-cta](#evg-cta-1)
      - [.evg-overlay](#evg-overlay-1)
      - [.evg-main-panel](#evg-main-panel)
      - [.evg-confirm-panel](#evg-confirm-panel)
    - [Button Classes](#button-classes)
      - [.evg-btn](#evg-btn)
      - [.evg-btn-primary](#evg-btn-primary)
      - [.evg-btn-secondary](#evg-btn-secondary)
      - [.evg-btn-outline-primary](#evg-btn-outline-primary)
      - [.evg-btn-outline-secondary](#evg-btn-outline-secondary)
      - [.evg-btn-sm](#evg-btn-sm)
      - [.evg-btn-lg](#evg-btn-lg)
      - [.evg-btn-dismissal](#evg-btn-dismissal)
    - [Heading Classes](#heading-classes)
      - [.evg-header](#evg-header)
      - [.evg-subheader](#evg-subheader)
      - [.evg-h1](#evg-h1)
      - [.evg-h2](#evg-h2)
      - [.evg-h3](#evg-h3)
      - [.evg-h4](#evg-h4)
      - [.evg-h5](#evg-h5)
      - [.evg-h6](#evg-h6)
    - [Display Classes](#display-classes)
      - [.evg-display-1](#evg-display-1)
      - [.evg-display-2](#evg-display-2)
      - [.evg-display-3](#evg-display-3)
      - [.evg-display-4](#evg-display-4)
    - [Typography Classes](#typography-classes)
      - [.evg-text-primary](#evg-text-primary)
      - [.evg-text-secondary](#evg-text-secondary)
      - [.evg-text-sm](#evg-text-sm)
      - [.evg-text-lg](#evg-text-lg)
      - [.evg-dark-on-light](#evg-dark-on-light)
      - [.evg-light-on-dark](#evg-light-on-dark)
      - [.evg-link](#evg-link)
    - [Other Classes](#other-classes)
      - [.evg-hide](#evg-hide)

### Jumbotron Classes

#### .evg-jumbotron

The parent container class of a jumbotron-style hero banner.

```css
.evg-jumbotron {
  position: relative;
  z-index: 2;
  display: -webkit-flex;
  display: flex;
  -webkit-flex-flow: column nowrap;
  flex-flow: column nowrap;
  -webkit-justify-content: center;
  justify-content: center;
  -webkit-align-items: center;
  align-items: center;
  width: 100%;
  height: 500px;
  padding: 10px;
  background-size: cover;
}
```

#### .evg-cta

Applies styling for call-to-action buttons.

```css
.evg-cta {
  display: inline-block;
  vertical-align: middle;
  margin-left: 0.5rem;
  font-size: 1rem;
  color: #fff;
  background-color: #000;
}
```

### Product Recommendation Classes

#### .evg-product-recommendations

The parent container class of a product recommendations block. Applies styling for the layout of all product recommendations.

```css
.evg-product-recommendations {
  position: relative;
  z-index: 2;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -ms-flex-flow: row nowrap;
  flex-flow: row nowrap;
  -webkit-box-pack: space-between;
  -ms-flex-pack: space-between;
  justify-content: space-between;
  -webkit-box-align: stretch;
  -ms-flex-align: stretch;
  align-items: stretch;
  width: auto;
  height: 100%;
  padding: 0;
}
```

#### .evg-product-recommendation

The container class of a single product recommendation. Applies styling for the layout of the content within each product recommendation.

```css
.evg-product-recommendation {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-flow: column nowrap;
  flex-flow: column nowrap;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: end;
  -ms-flex-align: end;
  align-items: flex-end;
  width: auto;
  margin: 0;
  padding: 0 0.5rem;
  text-align: center;
}
```

#### .evg-product-image

Applies styling for the product image for each product recommendation.

```css
.evg-product-image {
  width: 80%;
  height: auto;
}
```

#### .evg-product-details

Applies styling for the body of each product recommendation.

```css
.evg-product-details {
  width: 100%;
  height: 100%;
  min-height: 9rem;
  padding: 0.5rem 0;
}
```

#### .evg-product-name

Applies styling for the product name of each product recommendation.

```css
.evg-product-name {
  display: block;
  max-width: 90%;
  min-height: 2.5rem;
  margin: auto auto 0.25rem;
  color: #393939;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.25rem;
  text-decoration: none;
}
```

#### .evg-product-description

Applies styling for the product description of each product recommendation.

```css
.evg-product-description {
  overflow: hidden;
  width: 95%;
  max-height: 2rem;
  margin: 0 auto;
  font-size: 0.85rem;
  line-height: 1rem;
}
```

#### .evg-product-price

Applies styling for the product price of each product recommendation.

```css
.evg-product-price {
  margin-bottom: 0.5rem;
}
```

#### .evg-product-rating

Applies styling for the product rating of each product recommendation.

```css
.evg-product-rating {
  width: 5rem;
  margin: 0 auto 0.5rem auto;
  text-align: left;
  text-decoration: none;
}
```

#### .evg-star-empty

Applies styling for the empty rating stars of each product recommendation.

```css
.evg-star-empty {
  color: #dee3e8;
  background-color: #ffffff;
  text-align: left;
  text-decoration: none;
}
```

#### .evg-star-fill

Applies styling for filled rating stars of each product recommendation.

```css
.evg-star-fill {
  position: relative;
  overflow: hidden;
  margin-top: -1.4em;
  color: #ce763c;
  background-color: transparent;
}
```

### Content Recommendation Classes

#### .evg-content-recommendations

The parent container class of a content recommendations block. Applies styling for the layout of all content recommendations.

```css
.evg-content-recommendations {
  position: relative;
  z-index: 2;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -ms-flex-flow: row wrap;
  flex-flow: row wrap;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: start;
  -ms-flex-align: start;
  align-items: flex-start;
  width: auto;
  max-width: 960px;
  margin: 0 auto;
}
```

#### .evg-content-recommendation

The container class of a single content recommendation.

```css
.evg-content-recommendation {
  margin: 1.5rem;
}
```

#### .evg-content-image

Applies styling for the content image of each content recommendation.

```css
.evg-content-image {
  display: block;
  width: 100%;
  height: auto;
  margin: 0;
}
```

#### .evg-content-details

Applies styling for the body of each content recommendation.

```css
.evg-content-details {
  overflow: hidden;
  width: 100%;
  padding: 1rem;
  background-color: #fff;
  text-align: left;
}
```

#### .evg-content-title

Applies styling for the content title of each content recommendation.

```css
.evg-content-title {
  overflow: hidden;
  height: 2.5rem;
  margin: 0 auto 0.75rem auto;
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 2.5rem;
  text-decoration: none;
}
```

#### .evg-content-description

Applies styling for the content description of each content recommendation.

```css
.evg-content-description {
  overflow: hidden;
  height: 8rem;
  font-size: 1.25rem;
  line-height: 2rem;
}
```

### Form Classes

#### .evg-form

The parent container class of a form.

```css
.evg-form {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;

  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;

  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;

  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;

  width: 100%;
  text-align: center;
}
```

#### .evg-error-msg

Applies styling for error message texts.

```css
.evg-error-msg {
  color: #ff0000;
  font-size: 1rem;
}
```

#### .evg-opt-out-msg

Applies styling for an opt-out message.

```css
.evg-opt-out-msg {
  font-size: 1rem;
  text-decoration: underline;
  cursor: pointer;
}
```

#### .evg-email

Applies styling for an email input field.

```css
.evg-email {
  width: 75%;
  margin: 0.5rem 0;
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  color: #59575c;
}
```

### Modal Classes

#### .evg-modal

The parent container class of a window.

```css
.evg-modal {
  position: relative;
  z-index: 10000000;
}
```

#### .evg-overlay

Applies a semi-transparent layer over the page, behind a popup or a window.

```css
.evg-overlay {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  opacity: 0.3;
  width: 100%;
  height: 100%;
  background-color: #000;
}
```

### Popup Classes

#### .evg-popup

The parent container class of a popup.

```css
.evg-popup {
  position: fixed;
  top: 50%;
  left: 50%;
  width: 500px;
  height: 500px;
  padding: 20px;
  background-color: #fff;
  background-position: center bottom;
  background-size: cover;
  background-repeat: no-repeat;
  transform: translateX(-50%) translateY(-50%);
}
```

#### .evg-cta

Applies styling for call-to-action buttons.

```css
.evg-cta {
  display: inline-block;
  vertical-align: middle;
  margin-left: 0.5rem;
  font-size: 1rem;
  color: #fff;
  background-color: #000;
}
```

#### .evg-overlay

Applies a semi-transparent layer over the page, behind a popup or a window.

```css
.evg-overlay {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  opacity: 0.3;
  width: 100%;
  height: 100%;
  background-color: #000;
}
```

#### .evg-main-panel

The container class of the main panel of a popup. Applies styling for the layout of the content within the panel.

```css
.evg-main-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  width: 100%;
  height: 100%;
  text-align: center;
}
```

#### .evg-confirm-panel

The container class of the secondary confirmation panel of a popup. Applies styling for the layout of the content within the panel.

```css
.evg-confirm-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  width: 100%;
  height: 100%;
  text-align: center;
}
```

### Button Classes

#### .evg-btn

Applies basic styling to the button, including spacing and sizing. Use class on button, anchor, or input elements.

```css
.evg-btn {
  display: inline-block;
  vertical-align: middle;
  padding: 0.5rem 1rem;
  border: 1px solid transparent;
  border-radius: 3rem;
  color: #215ca0;
  background-color: transparent;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.15s ease-in-out, background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}
```

#### .evg-btn-primary

Applies a solid primary color background to the button, adding more visual weight.

```css
.evg-btn-primary {
  color: #ffffff;
  border-color: #215ca0;
  background-color: #215ca0;
  transition: background-color 0.15s, color 0.15s;
}

.evg-btn-primary:hover {
  color: #ffffff;
  border-color: #1c4e88;
  background-color: #1c4e88;
}
```

#### .evg-btn-secondary

Applies a solid secondary color background to the button, adding more visual weight.

```css
.evg-btn-secondary {
  color: #ffffff;
  border-color: #6c757d;
  background-color: #6c757d;
  transition: background-color 0.15s, color 0.15s;
}

.evg-btn-secondary:hover {
  color: #ffffff;
  border-color: #59595c;
  background-color: #59595c;
}
```

#### .evg-btn-outline-primary

Removes the background color on any button (transparent) and colors the text and border using the primary color.

```css
.evg-btn-outline-primary {
  color: #215ca0;
  border-color: #215ca0;
  transition: background-color 0.15s, color 0.15s;
}

.evg-btn-outline-primary:hover {
  color: #ffffff;
  border-color: #215ca0;
  background-color: #215ca0;
}
```

#### .evg-btn-outline-secondary

Removes the background color on any button (transparent) and colors the text and border using the secondary color.

```css
.evg-btn-outline-secondary {
  color: #6c757d;
  border-color: #6c757d;
  transition: background-color 0.15s, color 0.15s;
}

.evg-btn-outline-secondary:hover {
  color: #ffffff;
  border-color: #6c757d;
  background-color: #6c757d;
}
```

#### .evg-btn-sm

Decreases the default button size.

```css
.evg-btn-sm {
  padding: 0.25rem 0.75rem;
  font-size: 0.875rem;
}
```

#### .evg-btn-lg

Increases the default button size.

```css
.evg-btn-lg {
  padding: 0.5rem 2rem;
  font-size: 1.25rem;
}
```

#### .evg-btn-dismissal

Styles the button into an "X" symbol. Whenever possible, use this class on a `button` element with an `aria-label="Close"`.

```css
.evg-btn-dismissal {
  position: absolute;
  top: 0;
  right: 0;
  padding: 0 0.5rem;
  border: 1px solid transparent;
  background-color: transparent;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
}
```

### Heading Classes

#### .evg-header

Applies unique styling for headers.

```css
.evg-header {
    display: block;
    max-width: 90%;
    height: fit-content;
    text-align: center;
    margin-bottom: .5rem;
    font-size: 1.75rem;
    line-height: 1.75rem;
```

#### .evg-subheader

Applies unique styling for subheaders.

```css
.evg-subheader {
    display: block;
    max-width: 90%;
    height: fit-content;
    text-align: center;
    margin-bottom: .5rem;
    font-size: 1.5rem;
    font-weight: 300;
    line-height: 1.5rem;
```

#### .evg-h1

Applies styling for a level 1 heading.

```css
.evg-h1 {
  font-size: 2.5rem;
}
```

#### .evg-h2

Applies styling for a level 2 heading.

```css
.evg-h2 {
  font-size: 2rem;
}
```

#### .evg-h3

Applies styling for a level 3 heading.

```css
.evg-h3 {
  font-size: 1.75rem;
}
```

#### .evg-h4

Applies styling for a level 4 heading.

```css
.evg-h4 {
  font-size: 1.5rem;
}
```

#### .evg-h5

Applies styling for a level 5 heading.

```css
.evg-h5 {
  font-size: 1.25rem;
}
```

#### .evg-h6

Applies styling for a level 6 heading.

```css
.evg-h6 {
  font-size: 1rem;
}
```

**note:** Use `role="heading" aria-level="<heading level number>"` if you use non-semantic tags like a `div` to ensure that the headings are accessible.

### Display Classes

Classes for headers outside of the main page content, like jumbotron display headers. Use these classes to increase the font size of headings.

#### .evg-display-1

Increases size of the heading to the largest level.

```css
.evg-display-1 {
  font-size: 6rem;
  font-weight: 700;
  line-height: 1.2;
}
```

#### .evg-display-2

Increases size of the heading to the second largest level.

```css
.evg-display-2 {
  font-size: 5.5rem;
  font-weight: 700;
  line-height: 1.2;
}
```

#### .evg-display-3

Increases size of the heading to the third largest level.

```css
.evg-display-3 {
  font-size: 4.5rem;
  font-weight: 700;
  line-height: 1.2;
}
```

#### .evg-display-4

Increases size of the heading to the fourth largest level.

```css
.evg-display-4 {
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1.2;
}
```

### Typography Classes

#### .evg-text-primary

Changes text color to the primary color.

```css
.evg-text-primary {
  color: #343a40;
}
```

#### .evg-text-secondary

Changes text color to the secondary color.

```css
.evg-text-secondary {
  color: #6c757d;
}
```

#### .evg-text-sm

Decreases size of text within the main content (non-heading) of the page.

```css
.evg-text-sm {
  font-size: 0.85rem;
}
```

#### .evg-text-lg

Increases size of text within the main content (non-heading) of the page.

```css
.evg-text-lg {
  font-size: 1.25rem;
}
```

#### .evg-dark-on-light

Applies a dark text over light background color theme. Use to change the text color in the foreground and the color of the background.

```css
.evg-element1.evg-dark-on-light {
  color: #343a40;
}
.evg-element2.evg-dark-on-light {
  background-color: #fff;
}
```

#### .evg-light-on-dark

Applies a light text over dark background color theme. Use to change the text color in the foreground and the color of the background

```css
.evg-element1.evg-light-on-dark {
  color: #fff;
}
.evg-element2.evg-light-on-dark {
  background-color: #343a40;
}
```

#### .evg-link

Applies styling for text links.

```css
.evg-element1.evg-light-on-dark {
  color: #fff;
}
.evg-element2.evg-light-on-dark {
  background-color: #343a40;
}
```

### Other Classes

#### .evg-hide

Class for hiding elements.

```css
.evg-hide {
  visibility: hidden;
  display: none;
  width: 0;
  height: 0;
}
```

## See Also

- [_External Link_: Bootstrap](https://getbootstrap.com/docs/4.5/getting-started/introduction/)
