---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bd598efd5268b2dee0eacbb1b7f7fc40eff02f43957c18aa9b5715ca9a77252
title: Web Surveys
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/advanced-use-case-apis/web-surveys.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/web-surveys.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c23fdbb740b31a7373650d9eb99622e05b135e0fa210a640153a748d1305e421
products:
  - Salesforce Personalization
---
# Web Surveys

Marketing Cloud Personalization Surveys uses [SurveyJS](https://surveyjs.io/) to build and render surveys on your website. Surveys are deployed within web campaigns, leveraging Personalization's targeting rules and testing capabilities.

Use survey data to create user segments, enhance personalization experiences, A/B test to validate business impact, and analyze feedback. You can clone or build a survey using the Surveys editor in the Personalization UI, or use the SurveyJS JSON editor for more advanced customization. For more information about Personalization Surveys, see [Surveys](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_survey_about.htm). For detailed documentation on using the JSON survey editor, see the official [SurveyJS documentation](https://surveyjs.io/form-library/documentation/overview).

## Before You Begin

- Surveys are available to all Premium edition customers. If your account was created before April 7, 2021, request a Gears refresh from Support to turn on this feature. Your account administrator can then review the Gears list to confirm whether the Surveys Gear is enabled.
- Create at least one survey in the Surveys editor within the Personalization UI.

With these steps complete, you're ready to use Surveys in your web campaign templates.

To learn how to create a survey, see [Create a Survey](https://help.salesforce.com/s/articleView?id=sf.mc_pers_survey_create.htm).

## Third-Party Library

[SurveyJS](https://surveyjs.io/)

- Version: 1.0.95
- Sizes:
  - JS (compressed) - 149 KB
  - CSS (compressed) - 4 KB

This version of SurveyJS is a variant of the jQuery version, updated to use the [Cash](https://kenwheeler.github.io/cash/#docs) library included in the Personalization module of the Salesforce Interactions SDK. However, features such as SurveyJS custom widgets are currently not supported.

## API

### Methods

This code injects the SurveyJS library, renders the survey, and handles responses upon completion.

```typescript
renderSurvey(survey: Survey, renderTarget: Element): Promise<void>
```

The `Survey` interface defines the structure of the survey object, containing its ID, name, and the SurveyJS JSON configuration.

```typescript
interface Survey {
  id: string;
  name: string;
  config: SurveyConfig; // references SurveyJS's JSON object
}
```

To integrate custom resources, such as themes, use `injectSurveyResourcesIntoPage()`.

```typescript
injectSurveyResourcesIntoPage(): Promise<void>
```

### Implementation

1. Invoking `renderSurvey` automatically injects the SurveyJS library from the Personalization CDN using `injectSurveyResourcesIntoPage` on page load.

   **note:** This automatic injection doesn't occur for client-side page changes, such as those within a [Single-Page Application (SPA)](https://developer.mozilla.org/en-US/docs/Glossary/SPA).

2. The survey renders after the SurveyJS library instance loads.
3. Upon completion or submission of each survey page, the system parses the survey configuration and sends an event with each user's responses stored as survey attributes.

## Store Responses on the User Profile

Survey attributes are automatically created when you design a survey. You can view them in Personalization under **Settings > Attributes > Survey Attributes**. These attributes populate an individual user's profile with their survey responses only after Personalization receives a survey event in the correct format. For information about sending a survey event, see [Send a Survey Event](#send-a-survey-event).

Upon receiving a survey event, Personalization stores the responses within corresponding survey attributes. Each event must include the `surveyId`, `surveyStartTime`, and all survey attributes representing the user's responses.

Depending on the type of question, survey responses are stored in these formats:

- Matrix questions: `survey:<surveyId>:<questionId>:<rowId>`
- Other question types: `survey:<surveyId>:<questionId>`

Personalization generates `<surveyId>` and `<questionId>` to identify surveys and questions respectively. `<rowId>` is a unigue ID for a row within a Matrix question and is omitted for other question types.

By default, Personalization limits the number of survey attributes to 10.

### Send a Survey Event

The Surveys Gear automatically handles survey submissions and sends survey events in the required format. As a developer, you don't need to include any code that sends a survey event within your web campaign template.

These examples show how to manually track a survey event in each SDK namespace, if needed.

**important:** Avoid tracking survey events outside the Surveys gear.

```javascript
SalesforceInteractions.sendEvent({
    source: {
        surveyId: "string"
        surveyStartTime: "string"
    },
    user: {
        attributes: {
            "survey:<surveyId>:<questionId>:<rowId>": "string"
        }
    }
})
```

```javascript
Evergage.sendEvent({
    source: {
        surveyId: "string"
        surveyStartTime: "string"
    },
    user: {
        attributes: {
            "survey:<surveyId>:<questionId>:<rowId>": "string"
        }
    }
})
```

## Style Surveys

You can style your surveys in different ways using methods described in the SurveyJS documentation. Some of these methods include using [Custom CSS](https://surveyjs.io/Examples/Library/?id=survey-customcss&platform=jQuery&theme=bootstrap#content-js) and creating a [Custom Theme](https://surveyjs.io/Examples/Library/?id=custom-theme&platform=jQuery&theme=bootstrap#content-js).

These examples demonstrate how to apply custom styling with client-side JavaScript using the `applyTheme` function.

```javascript
function apply(context, template) {
  const contentZoneSelector = SalesforceInteractions.mcis.getContentZoneSelector(
    context.contentZone,
  );

  return SalesforceInteractions.DisplayUtils.bind(buildBindId(context))
    .pageElementLoaded(contentZoneSelector)
    .then((element) => {
      const $survey = SalesforceInteractions.cashDom(template(context).trim());

      return SalesforceInteractions.mcis.Surveys.injectSurveyResourcesIntoPage().then(() => {
        Survey.StylesManager.applyTheme("default");
        return SalesforceInteractions.mcis.Surveys.renderSurvey(context.survey, $survey).then(
          () => {
            SalesforceInteractions.cashDom(element).append($survey);
          },
        );
      });
    });
}
```

```javascript
function apply(context, template) {
  const contentZoneSelector = Evergage.getContentZoneSelector(context.contentZone);

  return Evergage.DisplayUtils.bind(buildBindId(context))
    .pageElementLoaded(contentZoneSelector)
    .then((element) => {
      const $survey = Evergage.cashDom(template(context).trim());

      return Evergage.Surveys.injectSurveyResourcesIntoPage().then(() => {
        Survey.StylesManager.applyTheme("default");
        return Evergage.Surveys.renderSurvey(context.survey, $survey).then(() => {
          Evergage.cashDom(element).append($survey);
        });
      });
    });
}
```

## Track Survey Statistics

When using the sample survey template in this section in a web campaign, an impression statistic is automatically tracked after the initial page of the survey renders. To track additional statistics, see [Campaign Stats Tracking](https://developer.salesforce.com/docs/marketing/personalization/templates/campaign-stats-tracking.md).

**Handlebars code**

```handlebars
{{!--
    Template: Sample Survey Template

    Requirements:
    1) Surveys are available to all Premium edition customers. If your account was provisioned prior to 4/7/2021, you
        will need to request a gears refresh for your account from support in order for the Survey gear to show up in
        your gears list and for the feature functionality to be fully enabled.
    2) Create at least one Survey in the Survey editor, which can be found in the Personalization UI.
--}}

<div id="evg-surveys" data-evg-campaign-id="{{campaign}}" data-evg-experience-id="{{experience}}"
    data-evg-user-group="{{userGroup}}" aria-label="Survey{{#if survey}} - {{survey.name}}{{/if}}">
</div>
```

**CSS**

```css
/* Default Theme */
```

**Client-side JavaScript**

```javascript
(function () {
  /**
    * @function buildBindId
    * @param {Object} context
    * @description Create unique bind ID based on the campaign and experience IDs.
    */
  function buildBindId(context) {
    return `${context.campaign}:${context.experience}`;
  }

  function apply(context, template) {
    const contentZoneSelector = SalesforceInteractions.mcis.getContentZoneSelector(
      context.contentZone,
    );

    return SalesforceInteractions.DisplayUtils.bind(buildBindId(context))
      .pageElementLoaded(contentZoneSelector)
      .then((element) => {
        const $survey = SalesforceInteractions.cashDom(template(context).trim());

        return SalesforceInteractions.mcis.Surveys.renderSurvey(context.survey, $survey).then(
          () => {
            SalesforceInteractions.cashDom(element).append($survey);
          },
        );
      });
  }

  function reset(context, template) {
    SalesforceInteractions.DisplayUtils.unbind(buildBindId(context));
    SalesforceInteractions.cashDom(
      `[data-evg-campaign-id="${context.campaign}"][data-evg-experience-id="${context.experience}"]`,
    ).remove();
  }

  function control(context) {
    const contentZoneSelector = SalesforceInteractions.mcis.getContentZoneSelector(
      context.contentZone,
    );
    return SalesforceInteractions.DisplayUtils.bind(buildBindId(context))
      .pageElementLoaded(contentZoneSelector)
      .then((element) => {
        SalesforceInteractions.cashDom(element).attr({
          "data-evg-campaign-id": context.campaign,
          "data-evg-experience-id": context.experience,
          "data-evg-user-group": context.userGroup,
        });
      });
  }

  registerTemplate({
    apply: apply,
    reset: reset,
    control: control,
  });
})();
```

```javascript
(function () {
  /**
    * @function buildBindId
    * @param {Object} context
    * @description Create unique bind ID based on the campaign and experience IDs.
    */
  function buildBindId(context) {
    return `${context.campaign}:${context.experience}`;
  }

  function apply(context, template) {
    const contentZoneSelector = Evergage.getContentZoneSelector(context.contentZone);

    return Evergage.DisplayUtils.bind(buildBindId(context))
      .pageElementLoaded(contentZoneSelector)
      .then((element) => {
        const $survey = Evergage.cashDom(template(context).trim());

        return Evergage.Surveys.renderSurvey(context.survey, $survey).then(() => {
          Evergage.cashDom(element).append($survey);
        });
      });
  }

  function reset(context, template) {
    Evergage.DisplayUtils.unbind(buildBindId(context));
    Evergage.cashDom(
      `[data-evg-campaign-id="${context.campaign}"][data-evg-experience-id="${context.experience}"]`,
    ).remove();
  }

  function control(context) {
    const contentZoneSelector = Evergage.getContentZoneSelector(context.contentZone);
    return Evergage.DisplayUtils.bind(buildBindId(context))
      .pageElementLoaded(contentZoneSelector)
      .then((element) => {
        Evergage.cashDom(element).attr({
          "data-evg-campaign-id": context.campaign,
          "data-evg-experience-id": context.experience,
          "data-evg-user-group": context.userGroup,
        });
      });
  }

  registerTemplate({
    apply: apply,
    reset: reset,
    control: control,
  });
})();
```

**Server-side TypeScript**

```typescript
import { SurveyReference, SurveyReferenceLookup } from "surveys";

export class SurveyTemplate implements CampaignTemplateComponent {
  @title("Survey Selector")
  @lookupOptions(() => new SurveyReferenceLookup())
  surveyReference: SurveyReference;

  run(context: CampaignComponentContext) {
    const survey = context.services.surveys.getSurvey(this.surveyReference.id);
    return {
      survey: survey,
    };
  }
}
```

## Sample Template

Download the sample survey template for your SDK namespace:

- [`SalesforceInteractions` namespace](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/SampleSurveyTemplate-SalesforceInteractions.zip)
- [`Evergage` namespace](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/SampleSurveyTemplate-Evergage.zip)

## See Also

- [_Salesforce Help_: Create a Survey](https://help.salesforce.com/s/articleView?id=sf.mc_pers_survey_create.htm)
- [_External Link_: SurveyJS](https://surveyjs.io/)
- [_External Link_: Cash Documentation](https://github.com/fabiospampinato/cash#documentation)
