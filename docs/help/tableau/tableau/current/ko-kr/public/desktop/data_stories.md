---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef11d28eec13a54929fc3f2d7a58c965d860fe78bc8919b3e37b88bb1c8bee57
title: Tableau 데이터 스토리 만들기(영어 전용)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c067758866f53a5131eedb073f8a8e723ced13b62c6a5ec389d72c7d1b3058d3
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리 만들기(영어 전용)

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

Tableau 대시보드의 요약 정보를 작성한 적이 있다면 시간이 많이 소요된다는 사실을 아실 겁니다. 공유할 인사이트를 선택하는 데는 시간이 걸리며 데이터가 업데이트될 때마다 요약을 다시 작성해야 합니다. Tableau 데이터 스토리는 대시보드 내에서 서술형 인사이트를 자동으로 생성하여 시간을 절약하고 관련 인사이트를 보여줍니다. 대시보드에서 비주얼리제이션을 탐색할 때 데이터 스토리로 작성된 스토리가 조정되므로 데이터에 대해 더 깊이 고찰하고 주요 인사이트를 빠르게 파악할 수 있습니다.

현재 작업 중인 Tableau의 위치에서 빠르게 데이터 스토리 개체를 대시보드에 추가할 수 있습니다. 또한 스토리에 사용되는 용어와 메트릭을 사용자 지정할 수 있으므로 해당 비즈니스에서 사용하는 언어가 데이터 스토리에 반영됩니다.

이제 Tableau를 사용하는 모든 위치에서 Tableau 데이터 스토리를 작성하고 볼 수 있습니다. 스토리를 만든 후에는 Tableau Mobile에서 데이터 스토리를 볼 수도 있습니다. 그러나 예를 들어 PDF로 대시보드를 내보내는 경우에는 데이터 스토리가 포함되지 않습니다.

## 데이터 스토리의 데이터 처리 방법 이해

데이터 스토리를 작성할 때 Tableau는 Tableau Cloud 또는 Tableau Server 환경에서 호스트되는 서비스를 사용합니다. [대시보드에 Tableau 데이터 스토리 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm)하거나 대시보드에서 데이터 스토리를 볼 때 Tableau는 [클라우드 보안](https://help.tableau.com/current/online/ko-kr/to_security.htm) 및 [Tableau Server 보안](https://help.tableau.com/current/server/ko-kr/security.htm)에 명시된 보안 표준을 사용하여 관련된 워크시트 데이터를 사용자가 로그인한 환경(즉, Tableau Cloud 사이트 또는 Tableau Server 인스턴스)으로 전송합니다. Tableau를 사용하는 모든 위치에서 데이터 스토리를 작성하고 볼 수 있습니다.

## 데이터 스토리 작성 방법 알아보기

Tableau 데이터 스토리는 규칙 기반 템플릿 NLG(자연어 생성)를 기반으로 합니다. 데이터 스토리는 자동화된 분석을 수행하여 기본 계산에서 고급 통계에 이르기까지 기초 데이터에 대한 관련성 있고 정확한 사실을 결정합니다. 데이터 스토리는 미리 정의된 언어 템플릿 라이브러리를 사용하여 이러한 사실을 자연어 인사이트로 합성하는 방식으로 스토리를 작성합니다. 데이터 스토리는 스토리에 연결된 Tableau 워크시트의 최신 요약 데이터를 사용하여 런타임에 이러한 템플릿을 처리합니다. [사용자 지정 언어 기능](https://help.tableau.com/current/pro/desktop/ko-kr/data_stories_customize.htm)을 활용하여 나만의 고유 언어 템플릿을 생성하고, 기능을 추가하고, 비즈니스 규칙을 정의하여 보다 관련성 있고 상황에 맞는 데이터 스토리를 구축할 수 있습니다.

**참고:** 데이터 스토리는 인사이트와 스토리를 작성하기 위해 생성형 AI, LLM(대규모 언어 모델) 또는 기계 학습을 사용하지 않습니다.

## 사이트의 데이터 스토리 관리

Tableau 관리자는 사이트에서 Tableau 데이터 스토리를 제공할지 여부를 선택할 수 있습니다. 데이터 스토리는 기본적으로 설정되어 있습니다.

1. Tableau 사이트에 로그인합니다.
2. 왼쪽 패널에서 **설정**을 선택합니다.
3. **일반** 탭에서 **데이터 스토리의 가용성** 섹션으로 스크롤합니다.
4. 데이터 스토리를 **설정**할지, 아니면 **해제**할지를 선택합니다.

**참고:** 데이터 스토리가 해제된 경우 이 기능을 다시 설정하면 대시보드에 이미 있던 데이터 스토리가 복원됩니다.

## 이 섹션의 다른 문서