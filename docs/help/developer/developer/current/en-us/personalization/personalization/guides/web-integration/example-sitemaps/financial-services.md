---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d41ac3ed20343c3bb3671356d8dcf9d1f04759e9cc921edb14c74466260ce162
title: Financial Services
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/web-integration/example-sitemaps/financial-services.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/financial-services.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4be249b28bb0259f5c5cbe72a4c11f6cc11b5064e9ec1492994e58d314d0027a
products:
  - Salesforce Personalization
---
# Financial Services

The following code sample depicts sitemap code for an imaginary implementation of Marketing Cloud Personalization on the Cumulus Financial Services website `https://www.cumulusfinserv.com/`. This sitemap code isn’t exhaustive and maps only key areas valuable for demonstrating an example implementation of Personalization. The primary focus of this sitemap code is to depict how to approach designing a Catalog for websites offering financial services.

For financial services implementations, we recommend using the Product catalog type as showcased in this example. In order to use this catalog type, we add a default price and quantity for each Product when creating line items as that data is not typically present on financial services Product Detail Pages (PDPs). Then on the forms associated with PDPs, we create a checkout flow and fire a `Purchase` interaction when the last step of a form is clicked. We don't recommend using a custom catalog object type as it doesn't as easily allow for conversion tracking. It's also harder to illustrate ownership when using a non-Product catalog type.

**important:** The sitemap code examples in this article are only for demonstration purposes. Avoid copying sample code into your Sitemap Editor as it is built around example scenarios that can differ from your implementation's goals and use cases.

## Example Sitemap for the SalesforceInteractions Namespace

```javascript
// This helper function is used help with the Purchase flow and returns an array of lineItems
function handleLineItems() {
    let itemId;
    if (window.localStorage.getItem('lastAddToCart')) {
        itemId = window.localStorage.getItem('lastAddToCart');
    }
    let purchaseLineItems = [];
    if (itemId != null) {
        let lineItem = {
            catalogObjectType: "Product",
            catalogObjectId: itemId,
            price: 1, 
            quantity: 1
        };
        purchaseLineItems.push(lineItem);
    }
    return purchaseLineItems;
}
/* 
 * This helper function handles adds to cart, adds the last carted item to local storage,
and sets a user attribute
 * called "lastAddToCart". This attribute can used for campaigns or recipe purposes. 
*/
function handleAddToCart(){
    let cartedItem = SalesforceInteractions.mcis.getLastPathComponentWithoutExtension(window.location.href).toUpperCase();
    window.localStorage.setItem("lastAddToCart", cartedItem);
    SalesforceInteractions.sendEvent({
        user: {
            attributes: {
                lastAddToCart: cartedItem
            }
        },
        interaction: {
            name: SalesforceInteractions.CartInteractionName.AddToCart,
            lineItem: {
                catalogObjectType: "Product",
                catalogObjectId: cartedItem,
                price: 1,
                quantity: 1
            }
        }
    })
}
/* This helper function passes in data from a form interaction and converts it into a proper actionEvent.
 * It also pulls all the possible selectors for form inputs to make sure they get scraped
 * to the correct user attributes.
*/
function handleFormInteraction({ interactionName, user = {}, order = {} }) {
    const actionEvent = {
        user: {
            ...user
        },
        interaction: {
            name: interactionName,
            order: {
                ...order
            }
        }
    };
    actionEvent.user.attributes = {
        firstName: SalesforceInteractions.cashDom("#firstName, input[name='firstName'], #form-appointment-first-name,
         #form-advisor-first-name, #form-advisor-first-name").val(),
        lastName: SalesforceInteractions.cashDom("#lastName, input[name='lastName'], #form-appointment-last-name,
         #form-advisor-last-name").val(),
        emailAddress: SalesforceInteractions.cashDom("#email, input[name='email'], #form-appointment-email,
         #form-advisor-email").val(),
        zipcode: SalesforceInteractions.cashDom("#zip, input[name='postal'], #form-appointment-zip, #form-advisor-zip,
         #form-application-zip").val(),
        existingCustomer: SalesforceInteractions.cashDom("select.form-control option[selected], #form-appointment-existing,
         #form-advisor-existing").val(),
        phone: SalesforceInteractions.cashDom("input[name='phone'], #form-application-phone").val(),
        companyName: SalesforceInteractions.cashDom("#form-appointment-company-name, #form-advisor-company-name").val(),
        over18: SalesforceInteractions.cashDom("#inlineAge:checked").val(),
        usCitizen: SalesforceInteractions.cashDom("#inlineCitizen:checked").val(),
        birthday: SalesforceInteractions.cashDom("#datepicker, input[name='birthday']").val(),
        addressLine1: SalesforceInteractions.cashDom("input[name='addr1'], #form-application-address-01").val(),
    }
    SalesforceInteractions.sendEvent(actionEvent);
}
/* This helper function helps with the form_complete pageTypes so the correct interaction name
 * is fired based on the form completed.
*/
function handleCompleteInteraction() {
    if (/^\/account\-application\-complete$/.test(window.location.pathname)) {
        return "Open an Account Form - Complete";
    } else if (/^\/quote\-application\-complete$/.test(window.location.pathname)) {
        return "Get A Quote Form - Complete";
    } else if (/loan\-application\-complete/.test(window.location.pathname)) {
        return "Pre-Approved Form - Complete";
    } else {
        return "Schedule Apppointment Form - Complete";
    }
}

SalesforceInteractions.init({
    cookieDomain: "cumulusfinserv.com",
    consents: [{
        purpose: SalesforceInteractions.mcis.ConsentPurpose.Personalization,
        provider: "Example Consent Manager",
        status: SalesforceInteractions.ConsentStatus.OptIn
    }]
}).then(() => {
    const sitemapConfig = {
        global: {
            contentZones: [
                { name: "global_popup"}
            ]
        },
        pageTypeDefault: {
            name: "default"
        },
        pageTypes: [
            {
                name: "personal_home",
                isMatch: () => /^\/$/.test(window.location.pathname),
                interaction: {
                    name: "Personal - Homepage"
                },
                contentZones: [
                    { name: "personal_home_hero", selector: ".hero-inner" },
                    { name: "personal_home_recommendations", selector: ".intro-content" },
                    { name: "personal_home_nav", selector: "body > div.category-menu" },
                ]
            },
            {
                name: "corporate_home",
                isMatch: () => /^\/corporate$/.test(window.location.pathname),
                interaction: {
                    name: "Corporate - Homepage"
                },
                contentZones: [
                    { name: "corporate_home_hero", selector: ".hero-inner" },
                    { name: "corporate_home_recommendations", selector: ".intro-content" },
                    { name: "corporate_home_nav", selector: "body > div.category-menu" },
                ]
            },
            {
                name: "login",
                isMatch: () => /^\/login$/.test(window.location.pathname),
                interaction: {
                    name: "Login Page"
                },
                listeners: [
                    SalesforceInteractions.listener("submit", ".form-signin", () => {
                        handleFormInteraction({
                            user: {
                                identities: {
                                    emailAddress: SalesforceInteractions.cashDom("inputEmail").val(),
                                    }
                                },
                            interactionName: "Contact Form Submit"
                        });
                    })
                ]
            },
            {
                name: "contact_us",
                isMatch: () => /^\/company\/contact\-us$/.test(window.location.pathname),
                interaction: {
                    name: "Contact Us"
                },
                listeners: [
                    SalesforceInteractions.listener("submit", ".form-signin", () => {
                        handleFormInteraction({
                            user: {
                                attributes: {
                                    message: SalesforceInteractions.cashDom(".form-control.contact").val()
                                }
                            },
                            interactionName: "Contact Form Submit"
                        });

                    })
                ]
            },
            {
                name: "pdp",
                isMatch: () => SalesforceInteractions.cashDom("div.container.product-intro").length > 0,
                interaction: {
                    name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
                    catalogObject: {
                        type: "Product",
                        id: SalesforceInteractions.resolvers.fromHref((url) => url.split("/").splice(-1)[0].toUpperCase()),
                        attributes: {
                            name: SalesforceInteractions.resolvers.fromSelector("h1"),
                            description: SalesforceInteractions.resolvers.fromSelector(".product-intro h3"),
                            price: 1,
                            url: SalesforceInteractions.resolvers.fromHref(),
                            imageUrl: SalesforceInteractions.resolvers.fromSelectorAttribute(".img-responsive", "src"),
                            inventoryCount: 1
                        },
                        relatedCatalogObjects: {
                            Category: SalesforceInteractions.resolvers.buildCategoryId(".nav a.current span", null, null, (id) => {
                                let topLevel = SalesforceInteractions.cashDom("li.current a").text().trim().toUpperCase();
                                return [topLevel+"|"+id.toUpperCase()];
                            }),
                            ItemClass: SalesforceInteractions.resolvers.fromSelectorMultiple("li.current a"),
                            Keyword: SalesforceInteractions.resolvers.fromMeta("keywords", (keyword) => {
                                return [keyword];
                            }),
                            Benefits: SalesforceInteractions.resolvers.fromSelectorMultiple(".product-details .col-md-6:nth-of-type(1) li"),
                            Requirements: SalesforceInteractions.resolvers.fromSelectorMultiple(".product-details .col-md-6:nth-of-type(2) li")
                        }
                    }
                },
                listeners: [
                    SalesforceInteractions.listener("click", ".product-intro .btn.green-btn.btn-med", handleAddToCart)
                ],
                contentZones: [
                    { name: "pdp_cta", selector: ".btn.green-btn.btn-med" },
                    { name: "pdp_image", selector: ".pdp-img-responsive"}
                ]
            },
            {
                name: "Category",
                isMatch: () => SalesforceInteractions.cashDom("div.offerings").length === 1,
                interaction: {
                    name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
                    catalogObject: {
                        type: "Category",
                        id: SalesforceInteractions.resolvers.buildCategoryId(".nav a.current span", null, null, (id) => {
                            let topLevel = SalesforceInteractions.cashDom("li.current a").text().trim().toUpperCase();
                            if (/.*\/investing\/retirement\-planning$/.test(window.location.href)) {
                                return "PERSONAL|INVESTING|RETIREMENT PLANNING";
                            } else {
                                return topLevel+"|"+id.toUpperCase();
                            }
                        }),
                        attributes: {
                            name: SalesforceInteractions.resolvers.fromSelector("h1"),
                            url: SalesforceInteractions.resolvers.fromHref(),
                            imageUrl: SalesforceInteractions.resolvers.fromSelectorAttribute(".img-responsive", "src"),
                        }
                    }
                },
                contentZones: [
                    { name: "category_hero_img", selector: ".svg-hero-container img" }
                ]
            },
            {
                name: "pre_approved",
                isMatch: () => /\/get-preapproved/.test(window.location.href),
                interaction: {
                    name: "Pre-Approved"
                },
                listeners: [
                    SalesforceInteractions.listener("click", "#form-application-01-next", () => {
                        handleFormInteraction({
                            interactionName: "Pre-Approved Form - Step 1 Submit",
                        });
                    }),
                     SalesforceInteractions.listener("click", "#form-application-02-next", () => {
                        handleFormInteraction({
                            user: {
                                attributes: {
                                    loanAmount: SalesforceInteractions.cashDom("#form-application-loan-amount").val(),
                                    purchasePrice: SalesforceInteractions.cashDom("#form-application-purchase-price").val(),
                                    downPayment: SalesforceInteractions.cashDom("#form-application-down-payment").val(),
                                    propertyType: SalesforceInteractions.cashDom("#form-application-property-type").val(),
                                    realtorPhone: SalesforceInteractions.cashDom("#form-application-phone-number").val()
                                }
                            },
                            interactionName: "Pre-Approved Form - Step 2 Submit",
                        });
                    }),
                    SalesforceInteractions.listener("click", "#startJourney", () => {
                        handleFormInteraction({
                            interactionName: SalesforceInteractions.OrderInteractionName.Purchase,
                            user: {
                                attributes: {
                                    income: SalesforceInteractions.cashDom("input[name='income']").val(),
                                    assets: SalesforceInteractions.cashDom("input[name='assets']").val()
                                }
                            },
                            order: {
                                lineItems: handleLineItems()
                            }
                        })
                    }),
                    SalesforceInteractions.listener("click", "#msform", (event) => {
                        if (SalesforceInteractions.cashDom(event.target).closest(".save").length > 0) {
                            const step = SalesforceInteractions.cashDom("#progressbar .active").length;
                            if (step > 0) {
                                handleFormInteraction({
                                    user: {
                                        attributes: { accountLifecycleState: "Pre-approved Open" }
                                    },
                                    interactionName: "Pre-approved Form Step " + step + " Save For Later",
                                });
                            }
                        }
                    })
                ]
            },
            {
                name: "form_complete",
                isMatch: () => /(appointment\-confirmed)|(loan\-application\-complete)|(^\/quote\-application\-complete$)
                |(^\/account\-application\-complete$)]/.test(window.location.pathname),
                interaction: {
                    name: handleCompleteInteraction()
                },
                contentZones: [
                    { name: "form_complete_app_wrapper", selector: ".application-wrapper" },
                    { name: "schedule_appointment_complete_app_wrapper", selector: ".ty-white-wrapper" }
                ]
            },
            {
                name: "get_quote",
                isMatch: () => /\/get\-a\-quote/.test(window.location.href),
                interaction: {
                    name: "Get A Quote"
                },
                listeners: [
                    SalesforceInteractions.listener("click", "#form-application-01-next", () => {
                        handleFormInteraction({
                            interactionName: "Get A Quote Form - Step 1 Submit",
                        });
                    }),
                     SalesforceInteractions.listener("click", "#form-application-02-next", () => {
                        handleFormInteraction({
                            user: {
                                attributes: {
                                    lastInsuranceType: SalesforceInteractions.cashDom("#insuranceType").val().toUpperCase(),
                                }
                            },
                            interactionName: "Get A Quote Form - Step 2 Submit",
                        });
                    }),
                    SalesforceInteractions.listener("click", "#startJourney", () => {
                        handleFormInteraction({
                            interactionName: SalesforceInteractions.OrderInteractionName.Purchase,
                            order: {
                                lineItems: handleLineItems()
                            }
                        })
                    }),
                    SalesforceInteractions.listener("click", "#msform", (event) => {
                        if (SalesforceInteractions.cashDom(event.target).closest(".save").length > 0) {
                            const step = SalesforceInteractions.cashDom("#progressbar .active").length;
                            if (step > 0) {
                                handleFormInteraction({
                                    user: {
                                        attributes: { accountLifecycleState: "Get A Quote Open" }
                                    },
                                    interactionName: "Get a Quote Form Step " + step + " Save For Later",
                                });
                            }
                        }
                    })
                ]
            },
            {
                name: "apply_creditcard",
                isMatch: () => /\/apply\-for\-a\-card/.test(window.location.href),
                interaction: {
                    name: "Apply For Credit Card"
                },
                listeners: [
                    SalesforceInteractions.listener("click", "fieldset:nth-of-type(1) input.next.btn.green-btn.btn-med", (event) => {
                        handleFormInteraction({
                            interactionName: "Apply for Credit Card Form - Step 1 Submit",
                        });
                    }),
                     SalesforceInteractions.listener("click", "fieldset:nth-of-type(2) input.next.btn.green-btn.btn-med", (event) => {
                        handleFormInteraction({
                            user: {
                                attributes: {
                                    lastCCType: SalesforceInteractions.cashDom("#card option").val().toUpperCase(),
                                }
                            },
                            interactionName: "Apply for Credit Card Form - Step 2 Submit",
                        });
                    }),
                    SalesforceInteractions.listener("click", "fieldset:nth-of-type(3) input.next.btn.green-btn.btn-med", (event) => {
                        handleFormInteraction({
                            user: {
                                attributes: {
                                    city: SalesforceInteractions.cashDom("input[name='city']").val(),
                                    state: SalesforceInteractions.cashDom("input[name='state']").val()
                                }
                            },
                            interactionName: "Apply for Credit Card Form - Step 3 Submit",
                        });
                    }),
                    SalesforceInteractions.listener("click", "#startJourney", () => {
                        handleFormInteraction({
                            interactionName: SalesforceInteractions.OrderInteractionName.Purchase,
                            order: {
                                lineItems: handleLineItems()
                            }
                        })
                    }),
                    SalesforceInteractions.listener("click", "#msform", (event) => {
                        if (SalesforceInteractions.cashDom(event.target).closest(".save").length > 0) {
                            const step = SalesforceInteractions.cashDom("#progressbar .active").length;
                            if (step > 0) {
                                handleFormInteraction({
                                    user: {
                                        attributes: { accountLifecycleState: "Apply for Credit Card Open" }
                                    },
                                    interactionName: "Apply for Credit Card Form Step " + step + " Save For Later",
                                });
                            }
                        }
                    })
                ]
            },
            {
                name: "open_account",
                isMatch: () => /\/open\-an\-account/.test(window.location.href),
                interaction: {
                    name: "Open an Account"
                },
                listeners: [
                    SalesforceInteractions.listener("click", "#form-application-01-next", () => {
                        handleFormInteraction({
                            interactionName: "Open an Account Form - Step 1 Submit",
                        });
                    }),
                     SalesforceInteractions.listener("click", "#form-application-02-next", (event) => {
                        handleFormInteraction({
                            user: {
                                attributes: {
                                    lastAccountType: SalesforceInteractions.cashDom("#form-application-account-type").val().toUpperCase(),
                                }
                            },
                            interactionName: "Open an Account Form - Step 2 Submit",
                        });
                    }),
                    SalesforceInteractions.listener("click", "#form-application-03-next", () => {
                        handleFormInteraction({
                            user: {
                                attributes: {
                                    addressLine2: SalesforceInteractions.cashDom("#form-application-address-02").val(),
                                    city: SalesforceInteractions.cashDom("#form-application-city").val(),
                                    state: SalesforceInteractions.cashDom("#form-application-state").val(),
                                }
                            },
                            interactionName: "Open an Account Form - Step 3 Submit",
                        });
                    }),
                    SalesforceInteractions.listener("click", "#startJourney", () => {
                        handleFormInteraction({
                            interactionName: SalesforceInteractions.OrderInteractionName.Purchase,
                            order: {
                                lineItems: handleLineItems()
                            }
                        })
                    }),
                    SalesforceInteractions.listener("click", "#msform", (event) => {
                        if (SalesforceInteractions.cashDom(event.target).closest(".save").length > 0) {
                            const step = SalesforceInteractions.cashDom("#progressbar .active").length;
                            if (step > 0) {
                                handleFormInteraction({
                                    user: {
                                        attributes: { accountLifecycleState: "Account Application Open" }
                                    },
                                    interactionName: "Open an Account Form Step " + step + " Save For Later",
                                });
                            }
                        }
                    })
                ]
            },
            {
                name: "schedule_appointment",
                isMatch: () => /\/corporate\/schedule\-appointment$/.test(window.location.href),
                interaction: {
                    name: "Schedule Appointment"
                },
                listeners: [
                    SalesforceInteractions.listener("click", "#form-appointment-schedule-btn", () => {
                        handleFormInteraction({
                            interactionName: SalesforceInteractions.OrderInteractionName.Purchase,
                            order: {
                                lineItems: handleLineItems()
                            },
                            user: {
                                attributes: {
                                    appointmentReason: SalesforceInteractions.cashDom("#form-appointment-reason").val(),
                                    branch: SalesforceInteractions.cashDom("#form-appointment-branch").val(),
                                    lastApptDate: SalesforceInteractions.cashDom("#form-appointment-date").val(),
                                    lastApptTime: SalesforceInteractions.cashDom("#form-appointment-time").val()
                                }
                            }
                        })
                    })
                ]
            },
            {
                name: "learn_more",
                isMatch: () => /\/corporate\/learn\-more/.test(window.location.href),
                interaction: {
                    name: "Learn More"
                },
                listeners: [
                    SalesforceInteractions.listener("click", "#form-advisor-submit-btn", () => {
                        handleFormInteraction({
                            interactionName: "Learn More Form - Submit",
                            user: {
                                attributes: {
                                    companySize: SalesforceInteractions.cashDom("#form-advisor-company-size").val(),
                                    industry: SalesforceInteractions.cashDom("#form-advisor-industry").val(),
                                }
                            }
                        })
                    })
                ]
            }
        ]
    };

    SalesforceInteractions.initSitemap(sitemapConfig);
});
```

## Example Sitemap for the Evergage Namespace

```javascript
Evergage.init().then(() => {
  const config = {
    global: {},
    pageTypes: [
      {
        name: "home",
        action: "Homepage",
        isMatch: () => /^\/$/.test(window.location.pathname),
        contentZones: [
          { name: "home_hero", selector: ".hero-inner" },
          { name: "home_recommendations", selector: ".intro-content" },
          { name: "home_nav", selector: "body > div.category-menu" },
        ],
      },
      {
        name: "product_detail",
        isMatch: () => Evergage.cashDom("div.container.product-intro").length > 0,
        action: "View Product",
        catalog: {
          Product: {
            _id: Evergage.resolvers.fromHref((url) => url.split("/").splice(-1)[0].toUpperCase()),
            name: Evergage.resolvers.fromSelector("h1"),
            price: 1,
            url: Evergage.resolvers.fromHref(),
            imageUrl: Evergage.resolvers.fromSelectorAttribute(".img-responsive", "src"),
            inventoryCount: 1,
            categories: Evergage.resolvers.buildCategoryId(
              ".nav a.current span",
              null,
              null,
              (id) => {
                return [id];
              },
            ),
            relatedCatalogObjects: {
              // In case you're using 'dimensions' instead of 'relatedCatalogObjects', you can continue to do so as they both function the same way.
              ItemClass: Evergage.resolvers.fromSelectorMultiple("li.current a"),
            },
          },
        },
        listeners: [
          Evergage.listener("click", ".product-intro .btn.green-btn.btn-med", (event) => {
            Evergage.sendEvent({
              itemAction: Evergage.ItemAction.AddToCart,
              cart: {
                singleLine: {
                  Product: {
                    _id: Evergage.util
                      .getPathname(window.location.href)
                      .split("/")
                      .splice(-1)[0]
                      .toUpperCase(),
                    price: 1,
                    quantity: 1,
                  },
                },
              },
            });
          }),
        ],
        contentZones: [{ name: "product_detail_cta", selector: ".btn.green-btn.btn-med" }],
      },
      {
        name: "pre_approved",
        isMatch: () => /\/get-preapproved/.test(window.location.href),
        action: "Pre-Approved",
        listeners: [
          Evergage.listener("click", "#msform", (event) => {
            if (Evergage.cashDom(event.target).closest(".next").length > 0) {
              const step = Evergage.cashDom("#progressbar .active").length - 1;
              if (step > 0) {
                const email = Evergage.cashDom("#form-application-email").val();
                let actionEvent = {
                  user: {},
                  action: "Get Pre-Approved Form Step " + step + " Submit",
                };
                if (email) {
                  actionEvent.user.id = email;
                }
                Evergage.sendEvent(actionEvent);
              }
            } else if (Evergage.cashDom(event.target).closest(".save").length > 0) {
              const step = Evergage.cashDom("#progressbar .active").length;
              if (step > 0) {
                const email = Evergage.cashDom("#form-application-email").val();
                let actionEvent = {
                  user: {
                    attributes: { LifecycleState: "Mortgage Application Open" },
                  },
                  action: "Get Pre-Approved Form Step " + step + " Save For Later",
                };
                if (email) {
                  actionEvent.user.id = email;
                }
                Evergage.sendEvent(actionEvent);
              }
            }
          }),
        ],
      },
    ],
  };

  Evergage.initSitemap(config);
});
```
