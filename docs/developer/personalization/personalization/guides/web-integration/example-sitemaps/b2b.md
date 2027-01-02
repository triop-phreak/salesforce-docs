---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf27d6b6176496e4ba8904f3674086a48ccfe2697aa9bf733e85d61d154bbe53
title: B2B
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/web-integration/example-sitemaps/b2b.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/b2b.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c69424d6e597c5c0a6abc5c87e4030a2833e1b7b3b6cf0fc9acf5504bf032be
products:
  - Salesforce Personalization
---
# B2B

Using [Tableau](https://www.tableau.com) as our "client", the following document describes and presents code for an example implementation. The sample code in this document is not exhaustive and maps only key areas of the site that are valuable for demonstration purposes. The primary focus is depicting how to approach designing a Catalog for B2B websites. While each implementation is unique, this sitemap contends with many issues, particularly mapping B2B sites and websites without purchasable products in general.

**important:** The sitemap code examples in this article are only for demonstration purposes. Avoid copying sample code into your Sitemap Editor as it is built around example scenarios that can differ from your implementation's goals and use cases.

## Client Requirements

This section outlines the functionality that our imaginary client requires from their implementation. Since each client or customer always has a unique set of requirements and use cases in mind for Marketing Cloud Personalization, experience is the real teacher when it comes to knowing what questions to ask clients to help them establish their goals and requirements for their use of Personalization.

### Primary Goal

- Understand the content a user is most interested in based on their prior interactions with the site.

### Home page type

- Recommend Blogs similar to recently viewed Blogs, fallback to promote trending Blogs.

### Solutions, Learning, and Product Landing page types

- Recommend Articles of the same Category (solutions, learn, or products) as the currently viewed landing page.
- Personalize banner based on past interest in Articles under the currently viewed Category

### Solutions, Learning, and Product page types

- Capture `Industry`, `JobRole`, `PageBundle`, and `Department` values as related catalog objects.

### Product page type

- Capture `Keyword` values as a related catalog object.
- Recommend related product Articles by `Keyword`.
- Distinguish between `Add-On` and `Software` products in the Catalog.

### Blog Landing page type

- Recommend trending `Blogs`.

### Blog page type

- Recommend related `Blog` posts based on category.

## Discovery

- Since it is the only identity consistently available on the web and used as a username when users log in to the site, `emailAddress` is used as the default Web SDK identity attribute used for this implementation. The site already uses email addresses to identify its users, so we are configuring Personalization to piggyback on that identity attribute.
  > _**Aside**: Since an email address is Personally Identifiable Information (PII), make sure you have the appropriate approval from within your organization before using it as a Personalization Identity. Additionally, using emails captured from web forms, other than a login form, as an Identity could potentially cause privacy issues where more than one user is tied to a Personalization user. In the following code, email is only being captured from the login form when a user successfully logs in. The code capturing user id is designed to work on [Tableau Public](https://public.tableau.com/) as this portion of the Tableau site is accessible by everyone with a free public account. For more information on Identity, read [Identity System Setup for the Web SDK](https://help.salesforce.com/s/articleView?id=sf.mc_pers_identity_web_sdk.htm)._
- While this site does promote products, there is no ability to purchase products or attribute revenue to them from other channels, matching with user activity from the web. Since we do not need the special capabilities of the `Product` item type for this implementation, we are instead using the `Article` item type, using `Category` to tell types of `Article` items apart.
  > _**Aside**: If the website had a more robust, hierarchical category system in which it could be possible to share `Category` information between the `Article` types, we would instead configure a catalog object specifically to house the type of `Article`, such as `ArticleType`. This way, if solutions and products shared `Category` data, they would be relatable to each other, instead of belonging to siloed `Category` hierarchies, each starting with their respective `Article` type (solutions, products, and learning)._
- There is a categorization system already natively built into the site's blog section, so our code scrapes the categories already present in the `dataLayer` as `Category` in the Personalization Catalog. Collecting `Category` data for the `Blogs` help build user affinity based on those categories. These categories are used to also power the customer's use case to recommend related `Blogs` on blog pages based on the currently viewed `Category`.
- In addition to `Category` data, the `dataLayer` contains other useful information, such as `Department` and `Job Role`. The values for `Department` and `Job Role` are collected as `relatedCatalogObjects` to tie them to each of the collected `Article` types. As these values are collected, they are used to build a user's affinity towards them, which can then be used for segmentation and potentially for recommending `Articles` of any `Category` based on one of these related catalog objects, instead of only recommending `Articles` of one type at a time.
- To distinguish between `Add-On` and `Software` products in the Catalog, as stated in the "Client Requirements", we are mapping a related catalog object called `ProductType` on the "product" page type. Remember, we are using the `Article` item type to house Catalog data for the `product`, `solutions`, and `learning` page types. As a result, our `ProductType` catalog object is attached to the `Article` Catalog item type when configuring the Catalog, even though it is mapped only on one page type containing `Article` Catalog data. The `ProductType` related catalog object helps to more granularly distinguish which type of product `Article` is being viewed by the user and create highly targeted recipes based on that activity, if desired.

**note:** The following examples assume that `emailAddress` has been configured as the default Web SDK Identity.

## Example Sitemap in the SalesforceInteractions Namespace

```javascript
SalesforceInteractions.init({
  cookieDomain: "tableau.com",
  consents: [
    {
      purpose: SalesforceInteractions.mcis.ConsentPurpose.Personalization,
      provider: "Example Consent Manager",
      status: SalesforceInteractions.ConsentStatus.OptIn,
    },
  ],
}).then(() => {
  const findInDataLayer = (targetAttribute) => {
    if (!window.dataLayer) {
      return;
    }
    for (let i = 0; i < window.dataLayer.length; i++) {
      const result = SalesforceInteractions.mcis.getValueFromNestedObject(
        "window.dataLayer[" + i + "]",
      );
      if (result && result[targetAttribute]) {
        return result;
      }
    }
    return;
  };

  // We set a value for this variable only once per page load and then reference it several times for the data found in the dataLayer needed for each page.
  let pageDetails;
  const setPageDetailsFromDataLayer = () => {
    pageDetails = pageDetails || findInDataLayer("entityId");
  };

  /*
    Here we will first check session storage for the islogin item containing the user's email that is associated with
    their account. This value is set in the global event listener in the site config when a submission event occurs. On this
    website, both successful and invalid form submissions emit a submission event, the page also is quickly reloaded
    after a successful login.
    In this unusual situation, we will first save the submitted data in session storage. Then when the page loads,
    we check for the islogin value in session storage and then look for a DOM element which indicates a successful
    login before retrieving the stored user email and sending our login event.
    */
  let loginEvent = sessionStorage.getItem("islogin");
  // if there is a stored login event...
  if (loginEvent) {
    // wait for the logged in user dropdown to appear in the nav, signifying a successful login
    SalesforceInteractions.DisplayUtils.pageElementLoaded(
      "#block-public-sitewide-ui-author-profile-dropdown",
    ).then(() => {
      // remove the stored email from session storage
      sessionStorage.removeItem("islogin");
      // construct and send the Login Success event to Personalization
      SalesforceInteractions.sendEvent({
        interaction: { name: "Login Success" },
        user: {
          /*
                        The users email address provided in the login form is sent to Personalization as user.identities.emailAddress because
                        in this example, emailAddress is configured to be the default identity for the web channel.
                    */
          identities: {
            emailAddress: loginEvent,
          },
        },
      });
    });
  }

  const config = {
    global: {
      contentZones: [
        { name: "global_popup" },
        { name: "global_infobar" },
        { name: "global_exit_intent" },
        /*
                Since the website does not have consistent selectors and structure within the Article pages,
                this content zone will be used to add recs to the bottom of Article pages.
                */
        { name: "global_footer", selector: "footer.global-footer" },
      ],
      listeners: [
        /*
                Here we are listening for all submission events that happen within this document. This pattern
                can be used to create generic form submission event handlers, or even just to consolidate them
                to one place in the sitemap code.
                */
        SalesforceInteractions.listener("submit", "body", (event) => {
          // Check the id of the event target to check for the login form we want to scrape data from
          if (event.target.id === "login-form") {
            // loop through login form fields...
            for (i = 0; i < event.target.length; i++) {
              // Find the email field by id within the event object.
              if (event.target[i].id === "login-email") {
                // save user email in session storage
                sessionStorage.setItem("islogin", event.target[i].value);
              }
            }
          }
        }),
      ],
    },
    pageTypeDefault: {
      name: "default",
      interaction: {
        name: "Default Page",
      },
    },
    pageTypes: [
      {
        name: "home",
        isMatch: () => /^\/$/.test(window.location.pathname),
        interaction: {
          name: "Homepage",
        },
        contentZones: [
          { name: "home_recs_1", selector: "section.datalocation-audience-segment-links" },
          { name: "home_recs_2", selector: "section.datalocation-customer-stories" },
        ],
      },
      {
        name: "products_landing",
        isMatch: () => /^\/products\/?$/.test(window.location.pathname),
        interaction: {
          name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
          catalogObject: {
            /*
                        Remember, Catalog IDs are case sensitive. Transforming collected values as all upper case or all lower
                        case is a common method for ensuring consistency throughout the site when creating Catalog IDs with the
                        sitemap which do not need to correspond to data in external systems.
                        */
            type: "Category",
            id: () =>
              SalesforceInteractions.mcis
                .getLastPathComponentWithoutExtension(window.location.pathname)
                .toLowerCase(),
            attributes: {
              url: SalesforceInteractions.resolvers.fromCanonical(),
              name: SalesforceInteractions.resolvers.fromMeta("og:title"),
            },
          },
        },
        contentZones: [{ name: "products_landing_hero_banner", selector: "#hero" }],
      },
      {
        name: "solutions_landing",
        isMatch: () =>
          /^\/solutions\/?(customers|industries|departments|technologies)?$/.test(
            window.location.pathname,
          ),
        interaction: {
          name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
          catalogObject: {
            /*
                        The last parameter of each resolver function accepts a function which returns whatever the desired final value is.
                        This is very useful when you need to transform or sanitize a scraped value before sending it to Interaction studio.

                        You can learn more about resolver functions here: https://developer.salesforce.com/docs/marketing/personalization/guide/sitemap-implementation.html#resolvers

                        Below, the pathname portion of the URL is transformed into a hierarchal Category id.
                        */
            type: "Category",
            id: SalesforceInteractions.resolvers.fromWindow("location.pathname", (path) =>
              path.split("/").slice(1).join("|").toLowerCase(),
            ),
            attributes: {
              url: SalesforceInteractions.resolvers.fromCanonical(),
              name: SalesforceInteractions.resolvers.fromMeta("og:title"),
            },
          },
        },
        contentZones: [{ name: "solutions_landing_hero_banner", selector: "#hero" }],
      },
      {
        name: "learning_landing",
        isMatch: () => /^\/learn\/?$/.test(window.location.pathname),
        interaction: {
          name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
          catalogObject: {
            type: "Category",
            id: () =>
              SalesforceInteractions.mcis
                .getLastPathComponentWithoutExtension(window.location.pathname)
                .toLowerCase(),
            attributes: {
              url: SalesforceInteractions.resolvers.fromCanonical(),
              name: SalesforceInteractions.resolvers.fromMeta("og:title"),
            },
          },
        },
        contentZones: [
          {
            name: "learning_landing_gray_recs",
            selector: ".entity-paragraphs-item.paragraph--type--cross-reference",
          },
          { name: "learning_landing_hero_banner", selector: "#hero" },
        ],
      },
      {
        name: "blog_landing",
        isMatch: () => /^\/about\/blog\/?$/.test(window.location.pathname),
        interaction: {
          name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
          catalogObject: {
            type: "Category",
            id: () =>
              SalesforceInteractions.mcis
                .getLastPathComponentWithoutExtension(window.location.pathname)
                .toLowerCase(),
            attributes: {
              url: SalesforceInteractions.resolvers.fromCanonical(),
              name: SalesforceInteractions.resolvers.fromMeta("og:title"),
            },
          },
        },
        contentZones: [
          { name: "blog_landing_card_wall", selector: ".card-wall" },
          { name: "blog_landing_hero_banner", selector: "#hero" },
        ],
      },
      {
        name: "product",
        action: "Product",
        isMatch: () => {
          if (/^\/products\//.test(window.location.pathname)) {
            /*
                        We only want to call setPageDetailsFromDataLayer() when pages which rely on scraping information from the dataLayer are actually matched.
                        Adding a conditional statement prevents this function from being called on every page on the site as Personalization resolves every
                        isMatch function to see which page type matches the current one.
                        */
            setPageDetailsFromDataLayer();
            return true;
          }
          return false;
        },
        interaction: {
          name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
          catalogObject: {
            /*
                        Remember, while this site does promote products, there is no ability to purchase products or attribute
                        revenue to them from other channels which would match with user activity from the web.
                        Since the special capabilities of the Product item type will not be needed for this implementation,
                        we will instead use the Article item type, utilizing Category to tell types of Article apart.
                        */
            type: "Article",
            /*
                        We are using SalesforceInteractions.mcis.getValueFromNestedObject() to more easily reference data from the pageDetails
                        object after the value is set when the page matches.
                        */
            id: () => SalesforceInteractions.mcis.getValueFromNestedObject("entityId", pageDetails),
            attributes: {
              name: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject("entityLabel", pageDetails),
              url: SalesforceInteractions.resolvers.fromCanonical(),
              imageUrl: SalesforceInteractions.resolvers.fromSelectorAttribute(
                "div.feature-highlight__image img",
                "src",
              ),
            },
            relatedCatalogObjects: {
              Category: SalesforceInteractions.resolvers.fromWindow("location.pathname", (path) => {
                const categories = path.split("/").slice(1);
                categories.pop();
                if (categories.length === 0) {
                  const dataLayerCategories = SalesforceInteractions.mcis.getValueFromNestedObject(
                    "page.category1",
                    pageDetails,
                  );
                  return dataLayerCategories ? [dataLayerCategories.toLowerCase()] : [];
                }
                return [categories.join("|").toLowerCase()];
              }),
              ProductType: () =>
                window.location.pathname.indexOf("add-ons") > -1 ? ["Add-On"] : ["Software"],
              Industry: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject(
                  "dataModelFields.field_dmo_industries",
                  pageDetails,
                ) || null,
              Department: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject(
                  "dataModelFields.field_departments",
                  pageDetails,
                ) || null,
              JobRole: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject(
                  "dataModelFields.taxonomy_vocabulary_23",
                  pageDetails,
                ) || null,
              PageBundle: () => {
                const pageBundle = SalesforceInteractions.mcis.getValueFromNestedObject(
                  "entityBundleNice",
                  pageDetails,
                );
                return pageBundle ? [pageBundle] : null;
              },
              Keyword: SalesforceInteractions.resolvers.fromMeta("keywords", (ele) => {
                return ele ? ele.split(/\,\s*/) : null;
              }),
            },
          },
        },
        listeners: [
          SalesforceInteractions.listener(
            "submit",
            "#webform-submission-email-embeddable-1-add-form",
            (event) => {
              SalesforceInteractions.sendEvent({
                interaction: { name: "Free Trial Download" },
                /*
                            A content zone is provided in this event in order to allow a campaign targeting the "global_infobar"
                            content zone to be returned in the response sent back from Personalization with this request.
                            */
                source: {
                  contentZones: ["global_infobar"],
                },
              });
            },
          ),
        ],
      },
      {
        name: "solutions",
        isMatch: () => {
          if (
            /\/solutions\/(?!customers|industries|departments|technologies)/.test(
              window.location.pathname,
            )
          ) {
            setPageDetailsFromDataLayer();
            return true;
          }
          return false;
        },
        interaction: {
          name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
          catalogObject: {
            type: "Article",
            id: () => SalesforceInteractions.mcis.getValueFromNestedObject("entityId", pageDetails),
            attributes: {
              name: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject("entityLabel", pageDetails),
              url: SalesforceInteractions.resolvers.fromCanonical(),
              imageUrl: SalesforceInteractions.resolvers.fromSelectorAttribute(
                "div.feature-highlight__image img",
                "src",
              ),
            },
            relatedCatalogObjects: {
              Category: SalesforceInteractions.resolvers.fromWindow("location.pathname", (path) => {
                const categories = path.split("/").slice(1);
                categories.pop();
                return [categories.join("|").toLowerCase()];
              }),
              Industry: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject(
                  "dataModelFields.field_dmo_industries",
                  pageDetails,
                ) || null,
              Department: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject(
                  "dataModelFields.field_departments",
                  pageDetails,
                ) || null,
              JobRole: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject(
                  "dataModelFields.taxonomy_vocabulary_23",
                  pageDetails,
                ) || null,
              PageBundle: () => {
                const pageBundle = SalesforceInteractions.mcis.getValueFromNestedObject(
                  "entityBundleNice",
                  pageDetails,
                );
                return pageBundle ? [pageBundle] : null;
              },
            },
          },
        },
      },
      {
        name: "learning",
        isMatch: () => {
          if (/^\/learn\//.test(window.location.pathname)) {
            setPageDetailsFromDataLayer();
            return true;
          }
          return false;
        },
        interaction: {
          name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
          catalogObject: {
            type: "Article",
            id: () => SalesforceInteractions.mcis.getValueFromNestedObject("entityId", pageDetails),
            attributes: {
              name: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject("entityLabel", pageDetails),
              url: SalesforceInteractions.resolvers.fromCanonical(),
              imageUrl: SalesforceInteractions.resolvers.fromSelectorAttribute(
                "div.feature-highlight__image img",
                "src",
              ),
            },
            relatedCatalogObjects: {
              Category: SalesforceInteractions.resolvers.fromWindow("location.pathname", (path) => {
                const categories = path.split("/").slice(1);
                categories.pop();
                return [categories.join("|").toLowerCase()];
              }),
              Industry: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject(
                  "dataModelFields.field_dmo_industries",
                  pageDetails,
                ) || null,
              Department: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject(
                  "dataModelFields.field_departments",
                  pageDetails,
                ) || null,
              JobRole: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject(
                  "dataModelFields.taxonomy_vocabulary_23",
                  pageDetails,
                ) || null,
              PageBundle: () => {
                const pageBundle = SalesforceInteractions.mcis.getValueFromNestedObject(
                  "entityBundleNice",
                  pageDetails,
                );
                return pageBundle ? [pageBundle] : null;
              },
            },
          },
        },
      },
      {
        name: "blog",
        isMatch: () => {
          if (/\/about\/blog\/\d+\/\d+\/.+/.test(window.location.pathname)) {
            setPageDetailsFromDataLayer();
            return true;
          }
          return false;
        },
        interaction: {
          name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
          catalogObject: {
            type: "Blog",
            id: () => SalesforceInteractions.mcis.getValueFromNestedObject("entityId", pageDetails),
            attributes: {
              name: () =>
                SalesforceInteractions.mcis.getValueFromNestedObject("entityLabel", pageDetails),
              url: SalesforceInteractions.resolvers.fromCanonical(),
              imageUrl: SalesforceInteractions.resolvers.fromMeta("og:image"),
            },
            relatedCatalogObjects: {
              Category: () => [
                SalesforceInteractions.mcis.getValueFromNestedObject(
                  "flatTaxonomy.blog_categories",
                  pageDetails,
                ),
              ],
            },
          },
        },
        listeners: [
          SalesforceInteractions.listener("submit", ".premium-access-ajax", () => {
            const eloquaId = findInDataLayer("EloquaGuid");
            if (eloquaId) {
              SalesforceInteractions.sendEvent({
                interaction: { name: "Tableau Blog Sign-up" },
                user: { attributes: { eloquaId: eloquaId } },
              });
            }
          }),
        ],
        contentZones: [
          /*
                    As in this case below, content zones do not necessarily have to denote content to be replaced, they can be
                    useful for inserting template content before or after the the DOM node with the provided selector.
                    */
          { name: "blog_text_content", selector: ".field--name-field-page-sections" },
        ],
      },
    ],
  };
  SalesforceInteractions.initSitemap(config);
});
```

## Example Sitemap in the Evergage Namespace

```javascript
Evergage.init({
  cookieDomain: "tableau.com",
}).then(() => {
  const findInDataLayer = (targetAttribute) => {
    if (!window.dataLayer) {
      return;
    }
    for (let i = 0; i < window.dataLayer.length; i++) {
      const result = Evergage.util.getValueFromNestedObject("window.dataLayer[" + i + "]");
      if (result && result[targetAttribute]) {
        return result;
      }
    }
    return;
  };

  // We set a value for this variable only once per page load and then reference it several times for the data found in the dataLayer needed for each page.
  let pageDetails;
  const setPageDetailsFromDataLayer = () => {
    pageDetails = pageDetails || findInDataLayer("entityId");
  };

  /*
    Here we will first check session storage for the islogin item containing the user's email that is associated with
    their account. This value is set in the global event listener in the site config when a submission event occurs. On this
    website, both successful and invalid form submissions emit a submission event, the page also is quickly reloaded
    after a successful login.
    In this unusual situation, we will first save the submitted data in session storage. Then when the page loads,
    we check for the islogin value in session storage and then look for a DOM element which indicates a successful
    login before retrieving the stored user email and sending our login event.
    */
  let loginEvent = sessionStorage.getItem("islogin");
  // if there is a stored login event...
  if (loginEvent) {
    // wait for the logged in user dropdown to appear in the nav, signifying a successful login
    Evergage.DisplayUtils.pageElementLoaded(
      "#block-public-sitewide-ui-author-profile-dropdown",
    ).then(() => {
      // remove the stored email from session storage
      sessionStorage.removeItem("islogin");
      // construct and send the Login Success event to Personalization
      Evergage.sendEvent({
        action: "Login Success",
        user: {
          /*
                        The users email address provided in the login form is sent to Personalization as user.id because
                        in this example, emailAddress is configured to be the default identity for the web channel.
                        */
          id: loginEvent,
        },
      });
    });
  }

  const config = {
    global: {
      contentZones: [
        { name: "global_popup" },
        { name: "global_infobar" },
        { name: "global_exit_intent" },
        /*
                Since the website does not have consistent selectors and structure within the Article pages,
                this content zone will be used to add recs to the bottom of Article pages.
                */
        { name: "global_footer", selector: "footer.global-footer" },
      ],
      listeners: [
        /*
                Here we are listening for all submission events that happen within this document. This pattern
                can be used to create generic form submission event handlers, or even just to consolidate them
                to one place in the sitemap code.
                */
        Evergage.listener("submit", document, (event) => {
          // Check the id of the event target to check for the login form we want to scrape data from
          if (event.target.id === "login-form") {
            // loop through login form fields...
            for (i = 0; i < event.target.length; i++) {
              // Find the email field by id within the event object.
              if (event.target[i].id === "login-email") {
                // save user email in session storage
                sessionStorage.setItem("islogin", event.target[i].value);
              }
            }
          }
        }),
      ],
    },
    pageTypeDefault: {
      name: "default",
    },
    pageTypes: [
      {
        name: "home",
        action: "Homepage",
        isMatch: () => /^\/$/.test(window.location.pathname),
        contentZones: [
          { name: "home_recs_1", selector: "section.datalocation-audience-segment-links" },
          { name: "home_recs_2", selector: "section.datalocation-customer-stories" },
        ],
      },
      {
        name: "products_landing",
        action: "Products Landing",
        isMatch: () => /^\/products\/?$/.test(window.location.pathname),
        catalog: {
          Category: {
            /*
                        Remember, Catalog IDs are case sensitive. Transforming collected values as all upper case or all lower
                        case is a common method for ensuring consistency throughout the site when creating Catalog IDs with the
                        sitemap which do not need to correspond to data in external systems.
                        */
            _id: () =>
              Evergage.util
                .getLastPathComponentWithoutExtension(window.location.pathname)
                .toLowerCase(),
            url: Evergage.resolvers.fromCanonical(),
            name: Evergage.resolvers.fromMeta("og:title"),
          },
        },
        contentZones: [{ name: "products_landing_hero_banner", selector: "#hero" }],
      },
      {
        name: "solutions_landing",
        action: "Solutions Landing",
        isMatch: () =>
          /^\/solutions\/?(customers|industries|departments|technologies)?$/.test(
            window.location.pathname,
          ),
        catalog: {
          Category: {
            /*
                        The last parameter of each resolver function accepts a function which returns whatever the desired final value is.
                        This is very useful when you need to transform or sanitize a scraped value before sending it to Interaction studio.

                        You can learn more about resolver functions here: https://developer.salesforce.com/docs/marketing/personalization/guide/sitemap-implementation.html#resolvers

                        Below, the pathname portion of the URL is transformed into a hierarchal Category id.
                        */
            _id: Evergage.resolvers.fromWindow("location.pathname", (path) =>
              path.split("/").slice(1).join("|").toLowerCase(),
            ),
            url: Evergage.resolvers.fromCanonical(),
            name: Evergage.resolvers.fromMeta("og:title"),
          },
        },
        contentZones: [{ name: "solutions_landing_hero_banner", selector: "#hero" }],
      },
      {
        name: "learning_landing",
        action: "Learning Landing",
        isMatch: () => /^\/learn\/?$/.test(window.location.pathname),
        catalog: {
          Category: {
            _id: () =>
              Evergage.util
                .getLastPathComponentWithoutExtension(window.location.pathname)
                .toLowerCase(),
            url: Evergage.resolvers.fromCanonical(),
            name: Evergage.resolvers.fromMeta("og:title"),
          },
        },
        contentZones: [
          {
            name: "learning_landing_gray_recs",
            selector: ".entity-paragraphs-item.paragraph--type--cross-reference",
          },
          { name: "learning_landing_hero_banner", selector: "#hero" },
        ],
      },
      {
        name: "blog_landing",
        action: "Blog Landing",
        isMatch: () => /^\/about\/blog\/?$/.test(window.location.pathname),
        catalog: {
          Category: {
            _id: () =>
              Evergage.util
                .getLastPathComponentWithoutExtension(window.location.pathname)
                .toLowerCase(),
            url: Evergage.resolvers.fromCanonical(),
            name: Evergage.resolvers.fromMeta("og:title"),
          },
        },
        contentZones: [
          { name: "blog_landing_card_wall", selector: ".card-wall" },
          { name: "blog_landing_hero_banner", selector: "#hero" },
        ],
      },
      {
        name: "product",
        action: "Product",
        isMatch: () => {
          if (/^\/products\//.test(window.location.pathname)) {
            /*
                        We only want to call setPageDetailsFromDataLayer() when pages which rely on scraping information from the dataLayer are actually matched.
                        Adding a conditional statement prevents this function from being called on every page on the site as Personalization resolves every
                        isMatch function to see which page type matches the current one.
                        */
            setPageDetailsFromDataLayer();
            return true;
          }
          return false;
        },
        catalog: {
          /*
                    Remember, while this site does promote products, there is no ability to purchase products or attribute
                    revenue to them from other channels which would match with user activity from the web.
                    Since the special capabilities of the Product item type will not be needed for this implementation,
                    we will instead use the Article item type, utilizing Category to tell types of Article apart.
                    */
          Article: {
            /*
                        We are using Evergage.util.getValueFromNestedObject() to more easily reference data from the pageDetails
                        object after the value is set when the page matches.
                        */
            _id: () => Evergage.util.getValueFromNestedObject("entityId", pageDetails),
            name: () => Evergage.util.getValueFromNestedObject("entityLabel", pageDetails),
            url: Evergage.resolvers.fromCanonical(),
            imageUrl: Evergage.resolvers.fromSelectorAttribute(
              "div.feature-highlight__image img",
              "src",
            ),
            categories: Evergage.resolvers.fromWindow("location.pathname", (path) => {
              const categories = path.split("/").slice(1);
              categories.pop();
              if (categories.length === 0) {
                const dataLayerCategories = Evergage.util.getValueFromNestedObject(
                  "page.category1",
                  pageDetails,
                );
                return dataLayerCategories ? [dataLayerCategories.toLowerCase()] : [];
              }
              return [categories.join("|").toLowerCase()];
            }),
            relatedCatalogObjects: {
              // In case you're using 'dimensions' instead of 'relatedCatalogObjects', you can continue to do so as they both function the same way.
              ProductType: () =>
                window.location.pathname.indexOf("add-ons") > -1 ? ["Add-On"] : ["Software"],
              Industry: () =>
                Evergage.util.getValueFromNestedObject(
                  "dataModelFields.field_dmo_industries",
                  pageDetails,
                ) || null,
              Department: () =>
                Evergage.util.getValueFromNestedObject(
                  "dataModelFields.field_departments",
                  pageDetails,
                ) || null,
              JobRole: () =>
                Evergage.util.getValueFromNestedObject(
                  "dataModelFields.taxonomy_vocabulary_23",
                  pageDetails,
                ) || null,
              PageBundle: () => {
                const pageBundle = Evergage.util.getValueFromNestedObject(
                  "entityBundleNice",
                  pageDetails,
                );
                return pageBundle ? [pageBundle] : null;
              },
              Keyword: Evergage.resolvers.fromMeta("keywords", (ele) => {
                return ele ? ele.split(/\,\s*/) : null;
              }),
            },
          },
        },
        listeners: [
          Evergage.listener(
            "submit",
            "#webform-submission-email-embeddable-1-add-form",
            (event) => {
              Evergage.sendEvent({
                action: "Free Trial Download",
                /*
                            A content zone is provided in this event in order to allow a campaign targeting the "global_infobar"
                            content zone to be returned in the response sent back from Personalization with this request.
                            */
                source: {
                  contentZones: ["global_infobar"],
                },
              });
            },
          ),
        ],
      },
      {
        name: "solutions",
        action: "Solutions",
        isMatch: () => {
          if (
            /\/solutions\/(?!customers|industries|departments|technologies)/.test(
              window.location.pathname,
            )
          ) {
            setPageDetailsFromDataLayer();
            return true;
          }
          return false;
        },
        catalog: {
          Article: {
            _id: () => Evergage.util.getValueFromNestedObject("entityId", pageDetails),
            name: () => Evergage.util.getValueFromNestedObject("entityLabel", pageDetails),
            url: Evergage.resolvers.fromCanonical(),
            imageUrl: Evergage.resolvers.fromSelectorAttribute(
              "div.feature-highlight__image img",
              "src",
            ),
            categories: Evergage.resolvers.fromWindow("location.pathname", (path) => {
              const categories = path.split("/").slice(1);
              categories.pop();
              return [categories.join("|").toLowerCase()];
            }),
            relatedCatalogObjects: {
              Industry: () =>
                Evergage.util.getValueFromNestedObject(
                  "dataModelFields.field_dmo_industries",
                  pageDetails,
                ) || null,
              Department: () =>
                Evergage.util.getValueFromNestedObject(
                  "dataModelFields.field_departments",
                  pageDetails,
                ) || null,
              JobRole: () =>
                Evergage.util.getValueFromNestedObject(
                  "dataModelFields.taxonomy_vocabulary_23",
                  pageDetails,
                ) || null,
              PageBundle: () => {
                const pageBundle = Evergage.util.getValueFromNestedObject(
                  "entityBundleNice",
                  pageDetails,
                );
                return pageBundle ? [pageBundle] : null;
              },
            },
          },
        },
      },
      {
        name: "learning",
        action: "Learning",
        isMatch: () => {
          if (/^\/learn\//.test(window.location.pathname)) {
            setPageDetailsFromDataLayer();
            return true;
          }
          return false;
        },
        catalog: {
          Article: {
            _id: () => Evergage.util.getValueFromNestedObject("entityId", pageDetails),
            name: () => Evergage.util.getValueFromNestedObject("entityLabel", pageDetails),
            url: Evergage.resolvers.fromCanonical(),
            imageUrl: Evergage.resolvers.fromSelectorAttribute(
              "div.feature-highlight__image img",
              "src",
            ),
            categories: Evergage.resolvers.fromWindow("location.pathname", (path) => {
              const categories = path.split("/").slice(1);
              categories.pop();
              return [categories.join("|").toLowerCase()];
            }),
            relatedCatalogObjects: {
              Industry: () =>
                Evergage.util.getValueFromNestedObject(
                  "dataModelFields.field_dmo_industries",
                  pageDetails,
                ) || null,
              Department: () =>
                Evergage.util.getValueFromNestedObject(
                  "dataModelFields.field_departments",
                  pageDetails,
                ) || null,
              JobRole: () =>
                Evergage.util.getValueFromNestedObject(
                  "dataModelFields.taxonomy_vocabulary_23",
                  pageDetails,
                ) || null,
              PageBundle: () => {
                const pageBundle = Evergage.util.getValueFromNestedObject(
                  "entityBundleNice",
                  pageDetails,
                );
                return pageBundle ? [pageBundle] : null;
              },
            },
          },
        },
      },
      {
        name: "blog",
        isMatch: () => {
          if (/\/about\/blog\/\d+\/\d+\/.+/.test(window.location.pathname)) {
            setPageDetailsFromDataLayer();
            return true;
          }
          return false;
        },
        catalog: {
          Blog: {
            _id: () => Evergage.util.getValueFromNestedObject("entityId", pageDetails),
            name: () => Evergage.util.getValueFromNestedObject("entityLabel", pageDetails),
            url: Evergage.resolvers.fromCanonical(),
            imageUrl: Evergage.resolvers.fromMeta("og:image"),
            categories: () => [
              Evergage.util.getValueFromNestedObject("flatTaxonomy.blog_categories", pageDetails),
            ],
          },
        },
        listeners: [
          Evergage.listener("submit", ".premium-access-ajax", () => {
            const eloquaId = findInDataLayer("EloquaGuid");
            if (eloquaId) {
              Evergage.sendEvent({
                action: "Tableau Blog Sign-up",
                user: { attributes: { eloquaId: eloquaId } },
              });
            }
          }),
        ],
        contentZones: [
          /*
                    As in this case below, content zones do not necessarily have to denote content to be replaced, they can be
                    useful for inserting template content before or after the the DOM node with the provided selector.
                    */
          { name: "blog_text_content", selector: ".field--name-field-page-sections" },
        ],
      },
    ],
  };
  Evergage.initSitemap(config);
});
```

## See Also

- [_Salesforce Help_: Identity System Setup for the Web SDK](https://help.salesforce.com/s/articleView?id=sf.mc_pers_identity_web_sdk.htm)
