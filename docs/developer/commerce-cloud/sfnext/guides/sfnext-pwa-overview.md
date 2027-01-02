---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc6880c4ec73ec12bdaf8985c8dcb94b3bec988a77dc75a7580aed3b2ab2372a
title: Migrate from PWA Kit to Storefront Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-pwa-overview.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6886167e87647ca6eddbfe08316b75392f09b468084234302f6f8392d16c1e40
products:
  - B2C Commerce
---
# Migrate from PWA Kit to Storefront Next

If you're a PWA Kit developer and are building a Storefront Next storefront, learn about the differences in the technologies and architecture used in PWA Kit and Storefront Next. Storefront Next keeps the same B2C Commerce backend model as PWA Kit (SCAPI, SLAS, and Managed Runtime), but it shifts implementation patterns across the stack. The storefront architecture shifts from a client-heavy, hook-driven architecture in PWA Kit to a server-first architecture built on React Router 7, Vite, and TypeScript in Storefront Next.

## Differences in Project Configuration and the Development Workflow

The PWA Kit and Storefront Next are structured, configured, built, and deployed differently. Migrate a custom Webpack-based workflow in PWA Kit to a more convention-driven Vite and TypeScript workflow in Storefront Next.

### Project Structure

PWA Kit organizes most app code under `app/` with centralized route definitions and explicit runtime entry files. Storefront Next shifts to `src/`, file-based routes, and framework conventions around root and route modules. The outcome is a more convention-driven layout with clearer boundaries for routes, providers, middleware, and adapters.

→ [Project Structure Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-project-structure.md)

### Project Configuration

PWA Kit uses JavaScript configuration with looser runtime validation and flatter structures. Storefront Next introduces typed config definitions, structured namespaces, and an environment-variable override model designed for safer server-client separation. Access patterns also become more context-aware on the server and hook-based in React components.

→ [Project Configuration Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-project-config.md)

### Build Tools

PWA Kit relies on Webpack, Babel, and Jest with multiple build concerns split across separate configs. PWA Kit supports TypeScript optionally through Babel while Storefront Next has TypeScript as a first-class citizen with strict mode enabled. Storefront Next standardizes on Vite, Vitest, and TypeScript-first configuration, which reduces config complexity and speeds up local iteration through faster startup and hot updates. Code splitting and bundle analysis also become more route- and chunk-oriented by default.

→ [Build System Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-build-tools.md)

### Development Workflow

PWA Kit development is driven by Webpack dev tooling and JavaScript-centric config. Storefront Next uses Vite and TypeScript for a faster, more integrated workflow with tighter feedback loops and stronger type safety. Operationally, teams typically see faster local startup, faster HMR, and more consistent tooling across dev/build/test tasks.

→ [Development Workflow Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-dev-workflow.md)

### Deployment

PWA Kit uses a traditional Webpack-based development server with configuration spread across multiple files. Storefront Next leverages Vite for faster development with native ESM, instant HMR, and type-safe configuration. The shift to Vite provides a more modern developer experience with faster feedback loops and better tooling integration.

→ [Deployment Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-deployment.md)

## Differences in Data Fetching, State Management, Storage, and Rendering

The runtime data and app state in PWA Kit is a client-heavy model while it’s a server-first model in Storefront Next. Learn about the rendering, caching, and session handling changes in Storefront Next that affect performance, security, and migration strategy.

### Data Fetching, Suspense, and Loading States

PWA Kit follows a fetch-on-render model where hooks request data during component render and expose manual loading flags. Storefront Next follows fetch-then-render with route loaders that gather data before component rendering, enabling Suspense and streaming patterns more naturally. This moves data concerns out of presentation components and simplifies loading orchestration.

PWA Kit typically handles loading imperatively with `isLoading` checks and manual fallbacks. Storefront Next uses React Suspense and promise-based route data consumption for declarative loading boundaries. This mechanism enables finer-grained streaming and less repetitive loading logic. To migrate to Storefront Next, refactor conditional loading branches into an explicit boundary or fallback design.

→ [Data Fetching and Loading States Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-data-fetching.md)

### State Management

While PWA Kit employs a stateless server architecture paired with TanStack Query for client-side caching, Storefront Next uses HTTP cookies for session persistence.

PWA Kit is stateless on the server side — all pages are server-rendered from the perspective of an unauthenticated (guest) shopper. On the client side, PWA Kit relies on TanStack Query (formerly React Query) as its primary mechanism for caching API responses and managing asynchronous state, supplemented by React Context for local state propagation.

Storefront Next uses HTTP cookies to persist authentication and basket state across requests, and React Context for client-side state management. The framework is unopinionated about state management beyond these defaults; developers are free to integrate the state management solution of their choice and customize the project to fit their requirements.

→ [State Management Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-state-management.md)

### Basket Management

PWA Kit and Storefront Next both use SCAPI baskets, but they differ in where basket state is managed and when full basket data is hydrated. Storefront Next emphasizes middleware-driven basket snapshots and loader/action-based updates with lazy hydration by default.

→ [Basket Management Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-basket-management.md)

### Rendering

PWA Kit SSR is Express-oriented with React Query hydration and optional island-style hydration controls. Storefront Next uses React Router framework SSR with loader-driven data flow, middleware chains, and native streaming/Suspense patterns. This rendering model reduces SSR boilerplate and aligns rendering behavior more directly with route modules.

→ [Server-Side Rendering (SSR) Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-rendering.md)



### Storage and Sessions

PWA Kit auth/session data often spans both server and client, including localStorage token usage in common patterns. Storefront Next centralizes auth on the server and uses `httpOnly` cookies as the primary session/token mechanism. This mechanism improves security posture and SSR consistency by reducing client-side token handling.

→ [Storage and Sessions Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-storage-sessions.md)

## Differences in API Integration and Routing

Find out how API calls, server handlers, and route definitions are organized in each storefront architecture. Transition from component-level hooks and centralized routing in PWA Kit to loader and action patterns, and file-based routing.

### API Integration

In PWA Kit, API usage is centered on `@salesforce/commerce-sdk-react` hooks and provider-based auth/caching inside components. In Storefront Next, API calls move into route loaders and actions through generated Salesforce B2C Commerce API (SCAPI) clients based on OpenAPI specs. The APIs are provided in the `@salesforce/storefront-next-runtime/scapi` package. Auth is applied through middleware and cache behavior controlled by router revalidation. The result is a thinner client runtime and clearer separation between read and write operations.

→ [API Integration Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-api-integration.md)

### Server Routes

PWA Kit server routes are typically centralized as Express handlers in SSR server code. Storefront Next replaces that with file-based resource routes, and loader and action handlers using standard Web `Request`/`Response` APIs. This routing approach distributes server behavior across route modules and aligns API endpoints with routing conventions.

→ [Server Routes Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-server-routes.md)

### Routing

PWA Kit uses React Router 5 with programmatic route arrays and manual splitting patterns. Storefront Next uses React Router 7 file-based routing with native nested layouts, typed loaders and actions, and automatic route-level splitting. Migrating generally means converting centralized route configuration into route files and moving route data logic into exports.

→ [Routing Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-routing.md)

## Differences in Styling, Components, Static Assets, and SEO

Check out front-end implementation differences between PWA Kit and Storefront Next, including UI composition, styling systems, asset handling, and metadata patterns. Map Chakra and PropTypes-era patterns in PWA Kit to the TypeScript-first and utility-class approach in Storefront Next.

### Styling

PWA Kit styling is largely Chakra CSS-in-JS with prop-based responsive and variant systems. Storefront Next styling centers on Tailwind utility classes, CSS variables, and class-variant composition. The migration is primarily a syntax and architecture shift from style props/theme objects to utility classes and typed variant helpers.

→ [Styling Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-styling.md)

### Components

PWA Kit components are typically JavaScript + PropTypes with Chakra primitives and style props. Storefront Next components are TypeScript-first and composed from Radix/shadcn patterns with utility-class styling and CVA-based variants. The main shift is from runtime styling and theme objects to compile-time class composition and typed component contracts.

→ [Component Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-components.md)

### Static Assets

PWA Kit uses Webpack-era asset helpers, sprite-based icon patterns, and custom responsive image utilities. Storefront Next adopts Vite-native asset resolution, direct public paths and imports, and component-based responsive image handling with modern preload behavior. Teams typically replace helper-heavy patterns with simpler import and path conventions.

→ [Static Assets Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-static-assets.md)

### SEO and Metadata

PWA Kit commonly uses `react-helmet` and supports dynamic API-driven meta tags in current implementations. Storefront Next uses the built-in React Router head/meta capabilities.

→ [SEO and Metadata Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-seo-metadata.md)

In this section:

- [Project Structure Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-project-structure.md)
- [Project Configuration Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-project-config.md)
- [Build System Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-build-tools.md)
- [Development Workflow Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-dev-workflow.md)
- [Deployment Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-deployment.md)
- [Data Fetching and Loading States Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-data-fetching.md)
- [State Management Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-state-management.md)
- [Basket Management Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-basket-management.md)
- [Server-Side Rendering (SSR) Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-rendering.md)
- [API Integration Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-api-integration.md)
- [Storage and Sessions Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-storage-sessions.md)
- [Server Routes Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-server-routes.md)
- [Routing Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-routing.md)
- [Styling Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-styling.md)
- [Component Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-components.md)
- [Static Assets Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-static-assets.md)
- [SEO and Metadata Differences with PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-seo-metadata.md)
