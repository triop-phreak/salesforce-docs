---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b06d5378cc278ed02df4b8a6b904c7a1df5f97314812e6b9daec5faa0092da39
title: Run SLDS Linter with SLDS AI Development Skills
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/slds_linter/guides/get-started/get-started-linter-AI-skills.md
canonical_url: https://developer.salesforce.com/docs/platform/slds-linter/guide/get-started-linter-AI-skills.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4fe2f75f4db6757b40ee046f3dae029986c53067e9505b12798c39e95f2f196
products:
  - Salesforce Platform
---
# Run SLDS Linter with SLDS AI Development Skills

SLDS Linter powers three SLDS AI development skills that guide coding agents through building, validating, and migrating SLDS-compliant components. If you're using Claude Code, Cursor, Agentforce Vibes, or another AI tool that supports the [Agent Skills](https://agentskills.io) specification, these skills run SLDS Linter as part of their workflow.

**note:** SLDS Linter currently parses only HTML and CSS files. If you're working in React or a similar framework, SLDS Linter coverage is currently limited.

Learn how each skill uses SLDS Linter plus where SLDS Linter's automated checks end and the skill's guidance begins.

## How SLDS AI Development Skills Work

SLDS Linter autofixes most violations with high confidence when you run the `lint` command with the `--fix` option. But some violations require judgment that SLDS Linter can't apply on its own. For example, when a hardcoded color value maps to more than one valid styling hook, the correct choice depends on the component's context.

SLDS AI development skills close that gap. These three skills read SLDS Linter's output, apply the decision logic, and choose the right fix. SLDS Linter plays a different role in each skill.

- `design-systems-slds-validate`
- `design-systems-slds-apply`
- `design-systems-slds2-migrate`

For new projects, use the [SLDS 2 AI Starter Kit](https://github.com/salesforce-ux/design-system-2-starter-kit), which includes the SLDS AI development skills already set up. For existing projects, install and run the SLDS AI development skills via the Agentforce Vibes plugin or install and run them directly in your AI tool with the `npx skills add forcedotcom/sf-skills` command. Browse full information about these skills — and all Salesforce agent skills — in the [Salesforce Skills Library](https://github.com/forcedotcom/sf-skills).

**note:** Each skill instructs the agent to run SLDS Linter and not skip it. Agents can still skip an SLDS Linter step even when it’s indicated as mandatory in the skill.

### design-systems-slds-validate

Audits code for SLDS compliance and produces a scored quality report.

SLDS Linter analyzes your design code against SLDS 2 rules and reports specific rule violations. The skill also checks for missing styling hook fallbacks, invented styling hook names, missing foreground and background styling hook pairing, strict `!important` tag usage, hardcoded pixel values, and accessibility attributes.

SLDS Linter results make up 30% of the overall quality score, alongside theming, accessibility, code quality, and component usage. The SLDS Linter score formula is: `100 − (10 × total errors) − (5 × total warnings)`.

**Example prompts:**

- Give this component a compliance score.
- Which SLDS rules is this component failing, and how severe are they?

### design-systems-slds-apply

Creates SLDS-compliant UI using the correct component blueprints, styling hooks, utility classes, and icons.

SLDS Linter runs as a mandatory validation step. The skill selects the right component and applies styling hooks first. It then runs SLDS Linter and works through the reported violations, before the component is considered fully compliant with SLDS 2 guidelines.

**important:** Combining the `design-systems-slds-apply` skill with custom instructions can cause an agent to skip the SLDS Linter validation step. So, use the skill on its own to create new LWC components with reliable SLDS compliance.

**Command:**

```
npx @salesforce-ux/slds-linter@latest lint <component-path>
```

**Example prompts:**

- I need a data table with sortable columns. Pick the correct SLDS component blueprint.
- Add utility classes and an icon to this card so it matches SLDS spacing conventions.

### design-systems-slds2-migrate

Migrates Lightning Web Components from SLDS 1 to SLDS 2.

The skill runs SLDS Linter as a mandatory first step with the `--fix` option to autofix simple violations. Then the skill works through the remaining violations one rule at a time. For example, `no-hardcoded-values-slds2`, `lwc-token-to-slds-hook`, `no-slds-class-overrides`, and so on. Then the skill reruns SLDS Linter until no errors or warnings remain.

**Command:**

```
npx @salesforce-ux/slds-linter@latest lint --fix
```

**Example prompts:**

- Uplift this component from SLDS 1 to SLDS 2 and resolve all violations.
- Replace all deprecated tokens in this component with SLDS 2 styling hooks.

## Run SLDS Linter Manually

You can run SLDS Linter through an AI development skill, or you can [run SLDS Linter](https://developer.salesforce.com/docs/platform/slds-linter/guide/use-scan-code.html) directly. Directly run SLDS Linter to check auto-fixable violations before invoking a skill, or to confirm a skill's changes independently.

## See Also

- [Salesforce Lightning Design System 2: AI Development Skills](https://www.lightningdesignsystem.com/2e1ef8501/p/8225d4-ai-development-skills)
- [Salesforce Lightning Design System 2: SLDS 2 AI Starter Kit](https://www.lightningdesignsystem.com/2e1ef8501/p/057d3b-slds-2-ai-starter-kit)
- [Salesforce Skills Library](https://github.com/forcedotcom/sf-skills)
