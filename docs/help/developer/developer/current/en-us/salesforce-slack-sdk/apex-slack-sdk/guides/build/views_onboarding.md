---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 327d720158ef39588919ec3775ca9fa0823b313f1d94e1823f09470a75e5af47
title: Onboarding with App Home
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-slack-sdk/apex-slack-sdk/guides/build/views_onboarding.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/views_onboarding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c14d6634d9e9620827ce44e324e26b3700147d98ab5a99b9928982eb985511c5
products:
  - Slack
---
# Onboarding with App Home

App Home is a private space in Slack that's shared by an app and a user. It's useful for onboarding users, such as showcasing the app's key features and including information and links to popular items.

Get users acquainted with your app with these onboarding block ideas. Use the Home tab to describe what the app helps users achieve. Also, use action verbs in button labels, like "Share Record" or "Post to Channel".

App Home contains 3 tabs:

- Home
- Messages
- About

The Home and About tabs are required in Salesforce apps.

## Introduction

Introduce your app with a value proposition. Include 1-2 call to actions to highlight key documentation or tutorials.

![Introduction](https://developer.salesforce.com/media/view_home_intro.png)

Here's the view definition.

```yaml
# apphome.view
description: "Home page"
schema:
  properties:
    bodyText:
      type: string
      required: true
    headerText:
      type: string
      defaultValue: "Welcome Home"
components:
  - definition: home
    properties:
      title: "Sample Home"
    components:
      - definition: header
        properties:
          text: "{!view.properties.headerText}"
      - definition: section
        properties:
          text: "{!view.properties.bodyText}"
      - definition: actions
        components:
          - definition: button
            properties:
              name: "my_button"
              label: "Take a Tour"
              value: "take_tour"
            events:
              onclick:
                definition: "apex__action__TakeTour"
```

When a user opens App Home, the `app_home_opened` event is triggered. To onboard users on how to use your app, handle the `app_home_opened` event.

This Apex class responds to the `app_home_opened` event by publishing `apphome.view`.

```java
/* Publish apphome.view using Slack.EventDispatcher */
public class AppHomeOpened extends Slack.EventDispatcher {

    public override Slack.ActionHandler invoke(Slack.EventParameters parameters, Slack.RequestContext context) {
        return Slack.ActionHandler.ack(new Handler(parameters, context));
    }

    public class Handler implements Slack.RunnableHandler {

        Slack.EventParameters parameters;
        Slack.RequestContext context;

        public Handler (Slack.EventParameters parameters, Slack.RequestContext context){
            this.parameters = parameters;
            this.context = context;
        }

        public void run () {
            // Gets the IntroSlackApp.slackapp app definition
            Slack.App app = Slack.App.IntroSlackApp.get();
            Slack.BotClient botClient = app.getBotClientForTeam(context.getTeamId());
            // Gets the userId
            String event = String.valueOf(parameters.getEvent());
        	  String userId = event.substringBetween('user=', ',');
            // Gets the apphome view and publish it
            Slack.ViewReference viewReference = Slack.View.apphome.get();
            viewReference.setParameter('headerText', 'Introduction');
            viewReference.setParameter('bodyText', 'Introduce your app with a value proposition. Display 1-2 maximum call to actions that demonstrate key documentation and tutorials. Hands-on walkthroughs and tutorials to get folks using your app right away are preferred.');
            Slack.HomeView homeView = new Slack.HomeView.builder()
                .viewReference(viewReference)
                .build();

            Slack.ViewsPublishRequest req = new Slack.ViewsPublishRequest.builder()
                .userId(userId)
                .view(homeView)
                .build();

            Slack.ViewsPublishResponse response = botClient.ViewsPublish(req);
            if(response.getError() != null) {
              System.debug(response.getError());
            }
        }
    }
}
```

## Main Actions

List 1-3 common actions for users to perform.

![Main Actions](https://developer.salesforce.com/media/view_home_modal.png)

Here's the view definition.

```yaml
description: "Common Actions Example"
components:
  - definition: modal
    properties:
      title: "Getting Started"
    components:
      - definition: header
        name: "basics"
        properties:
          text: "Basics"
      - definition: section
        properties:
          text: "Describe what this slash command does"
      - definition: section
        properties:
          text:
            type: "mrkdwn"
            text: "`/slashcommand1`"
      - definition: header
        name: "shortcuts"
        properties:
          text: "Shortcuts"
      - definition: actions
        name: "run_shortcut"
        components:
          - definition: button
            properties:
              label: "Run Shortcut"
              style: "primary"
              name: "run_shortcut_button"
            events:
              onclick:
                definition: "apex__action__DoSomething"
```

## Help and Feedback

Display help, documentation, videos, or tutorials for deeper features that might navigate a user outside of Slack. Provide a feedback link to enable customers to easily send their feedback about the app.

![Help & Feedback](https://developer.salesforce.com/media/view_home_help.png)

Here's the view definition.

```yaml
description: "Help & Feedback Example for App Home"
components:
  - definition: home
    properties:
      title: "Sample Home"
    components:
      - definition: header
        properties:
          text: "Help & Feedback"
      - definition: section
        properties:
          text:
            type: "mrkdwn"
            text: "• <https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000kGtASAU|Apex SDK for Slack (UISF Apex) Trailblazer Community> \n • <https://developer.salesforce.com/blogs/2021/09/introducing-foyer-native-slack-integration-for-the-salesforce-platform | Introducing Foyer — Native Slack Integration for the Salesforce Platform> "
            disableEncoding: true
```

See the [markdwn](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/components/composition.md#mrkdwn) text type.

## Dashboard and Settings

Additionally, you can list an overview for common tasks to be done within your app. Define a default view that leans towards showing active or relevant items. List all personal settings for your app including connecting to Salesforce, managing notifications, and other preferences.

![Dashboard and Settings](https://developer.salesforce.com/media/view_home_dashboard.png)

## See Also

- [Onboarding experiences](https://api.slack.com/start/designing/onboarding)
- [Home is where the tabs are](https://api.slack.com/surfaces/tabs#designing)
- [Formatting text for app surfaces](https://api.slack.com/reference/surfaces/formatting#line-breaks)
