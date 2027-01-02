---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76bb8b129bacceefb3bb191d4ce26c561a910c870759c0ab0e627e1160b15fd1
title: "4단계: Tableau Next AI 기능 사용"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c48785bd1ff13d8e09270fd674c6d84508b1714c5221f1699e510b70cba2236
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 4단계: Tableau Next AI 기능 사용

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

**이 단계는 누가 수행합니까?** Tableau Next 관리자, Slack 관리자

**이 단계 정보:** 이러한 기능은 선택 사항이기는 하지만 Tableau Next에 필수적인 기능입니다.

## Agentforce for Analytics 설정

**이유:** Agentforce for Analytics에는 여러 가지 유용한 기능이 포함되어 있습니다. Data Pro를 사용하면 Tableau Next에서 계산된 필드를 만들고 구체화할 수 있습니다. 시맨틱 모델 큐레이션을 사용하면 Tableau 시맨틱에서 관계 제안을 받고 관계를 만들 수 있습니다. 컨시어지: Analytics Q&A를 사용하면 Agentforce 패널(메트릭 세부 정보 페이지 또는 대시보드 뷰)에서 데이터를 탐색하기 위한 질문을 할 수 있습니다. Agentforce for Analytics 및 설정에 대한 자세한 개요는 Tableau Next 도움말에서 [Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm)를 참조하십시오.

이 단계는 네 부분으로 구성됩니다.

수행하는 방법

### Agentforce for Analytics 활성화

1. '설정'에서 '빠른 찾기' 상자에 `Tableau Next`를 입력하고 Tableau Next 기능을 선택합니다.
2. Agentforce for Analytics를 설정합니다.
3. Agent 기능을 설정합니다.
    
    1. 컨시어지: Analytics Q&A: 데이터 분석용 하위 에이전트가 포함됨
    2. Data Pro - 시맨틱 모델 생성: Data Pro - 준비 및 모델링 하위 에이전트가 포함됨
    3. Inspector: 사전 알림: 데이터 알림 관리용 하위 에이전트가 포함됨

### Analytics and Visualization 템플릿을 사용하여 에이전트 만들기

Tableau Next 관리자는 이 에이전트를 한 번만 만들면 됩니다.

1. 사용 권한 집합을 Tableau Next 관리 사용자에 추가합니다.
    
    1. '설정'의 '빠른 찾기' 상자에 사용자를 입력하고 선택합니다.
    2. 사용자를 선택하고 권한 집합 할당을 클릭합니다.
    3. 할당 편집을 클릭합니다.
    4. 해당 사용자에 대한 Tableau Next 사용 권한 집합을 선택합니다. Tableau Next 사용 권한 집합에 대한 자세한 내용은 [사용자에게 Data 360 및 Tableau Next 사용 권한 집합 할당](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_configure_data_cloud.htm#Assign)을 참조하십시오.
    5. Data Cloud 건축사 사용 권한 집합을 선택하고 추가를 클릭합니다.
    6. Tableau Next 관리자 사용 권한 집합을 선택하고 추가를 클릭합니다.
    7. 작업 내용을 저장합니다.
2. Analytics and Visualization 에이전트를 만들고 데이터 분석 및 시맨틱 모델 큐레이션용 하위 에이전트를 추가합니다.
    
    1. '설정'의 '빠른 찾기' 상자에 Agent를 입력하고 Agentforce 에이전트를 선택합니다.
    2. 새 에이전트를 클릭합니다.
    3. 템플릿에서 만들기를 선택하고 분석 및 비주얼리제이션 템플릿을 선택한 후 다음을 클릭합니다.
    4. 템플릿과 함께 제공되는 에이전트의 하위 에이전트 및 동작을 검토합니다.
    5. 하위 에이전트를 추가합니다.
        
        1. 데이터 분석: 데이터 분석 동작이 포함됨
        2. Data Pro - 준비 및 모델링: 계산된 필드 만들기 및 시맨틱 데이터 모델 만들기 동작이 포함됨
        3. 데이터 알림 관리: 데이터 알림 만들기 동작이 포함됨
        
        추가한 하위 에이전트가 내 에이전트에 할당되고 Agentforce Builder의 Subagents(하위 에이전트) 패널에 표시됩니다.
    6. 다음을 클릭합니다.
    7. [시스템 메시지](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm) 및 [언어 설정](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm)과 같은 에이전트의 설정을 정의합니다. 이러한 설정은 에이전트가 대화에서 어떻게 행동하고 자신을 표현하는지 결정합니다.
    8. Knowledge를 사용하여 질문에 답변 동작을 통해 에이전트의 응답 근거가 될 데이터 원본을 선택한 다음 만들기를 클릭합니다. 자세한 내용은 [에이전트에 데이터 라이브러리 할당](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm)을 참조하십시오.
    9. Agentforce Builder에서 에이전트를 테스트하여 에이전트가 예상대로 수행되고 [보안 표준을 충족하는지](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm) 확인합니다.
    10. 준비가 되면 [에이전트를 활성화](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm)합니다.
3. 에이전트 액세스를 위한 새 사용 권한 집합 또는 프로필을 만듭니다.
    
    사용 권한 집합 또는 프로필을 만들어 새 Analytics and Visualization 에이전트에 액세스할 수 있는 사용자를 제어할 수 있습니다. Analytics and Visualization 에이전트에서 작동하는 사용 권한 집합이 이미 있는 경우 새로 만들 필요가 없습니다.
    
    새 사용 권한 집합을 만들려면:
    
    1. '설정'의 '빠른 찾기' 상자에 권한 집합을 입력하여 선택합니다.
    2. 새로 만들기를 클릭합니다.
    3. 사용 권한 집합 정보를 입력합니다.
    4. 필요한 사용 권한 및 설정을 사용 권한 집합에 추가합니다. 자세한 내용은 도움말에서 [사용 권한 집합 만들기](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm) 및 [사용 권한 집합에서 사용 권한 및 액세스 구성](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm)을 참조하십시오.
4. 에이전트에 액세스 권한을 부여합니다.
    
    1. '설정'의 '빠른 찾기' 상자에 `Agents`를 입력한 다음 Agentforce 에이전트를 선택합니다.
    2. Agentforce Agents Setup(Agentforce 에이전트 설정) 페이지에서 에이전트 이름을 클릭하여 세부 사항 페이지를 엽니다.
    3. '에이전트 세부 사항' 페이지에서 Agent Access(에이전트 액세스) 탭을 선택합니다.
    4. Agent Access(에이전트 액세스) 탭은 Agentforce 직원 에이전트에게만 나타납니다.
    5. Permission Sets with Agent Access(에이전트 액세스 권한이 있는 권한 집합)에서 추가를 클릭합니다.
    6. 이전 단계에서 만든 사용 권한 집합을 검색합니다.
    7. 추가를 클릭합니다.

선택한 사용 권한 집합에 에이전트가 할당됩니다. 이제 Agent Access(에이전트 액세스) 탭에서 업데이트된 액세스 권한을 볼 수 있습니다.

자세한 내용은 [직원 에이전트 액세스 관리](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)를 참조하십시오. 선택적 시맨틱 레이어 기능을 포함하여 에이전트 기능의 전체 목록은 [Agentforce for Analytics 설정](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)의 Agentforce for Analytics 활성화 섹션을 참조하십시오.

이러한 단계가 완료되면 사용자는 에이전트를 선택하고 Tableau Next의 Agentforce에서 새 에이전트를 선택할 수 있습니다.

![Einstein Copilot 드롭다운이 열려 있고 Select Agent 메뉴에 Analytics and Visualization이 하이라이트되어 있습니다.](/tableau/current/ko-kr/tableau-next/ko-kr/Img/tabnext_select_agent.png)

자세히 알아보기: [Agentforce for Analytics 설정](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)

## 시맨틱 AI 사용

이유: Agentforce를 사용한 계산된 필드 동작을 만드는 것을 포함하여 Tableau Semantics에서 AI 지원 모델링에 필요합니다.

수행하는 방법

1. Tableau Next에서 관리를 클릭한 다음 설정을 클릭합니다.
2. 일반 페이지에서 다음 중 하나 이상을 사용하도록 설정합니다.
    
    - 시맨틱 내장형 AI: 시맨틱 모델 생성 및 유지 관리를 빠르게 처리하고 간소화합니다.
    - 시맨틱 모델 AI 최적화(베타): 이를 사용하면 시맨틱 데이터 모델에서 자동 검사를 통해 최적화 기회를 감지할 수 있습니다. 이 도구는 AI 기반 에이전트 및 분석의 모델 품질과 안정성을 향상시키기 위해 문제점을 파악하고 해결 방안을 제시합니다.
    - 시맨틱 설명 생성기(베타): AI를 사용하는 시맨틱 모델 엔터티에 대한 설명 초안을 작성합니다. 정확한 설명은 에이전트 응답의 정확성을 높입니다. 저장하기 전에 제안을 검토하고 편집하십시오.
    - Q&A 보정(베타): Tableau Next 메뉴에서 이 도구에 액세스하여 컨시어지에서 질문을 테스트한 다음 결과를 확인하고 보정할 수 있습니다.

## 수고하셨습니다!

축하합니다! 작업 흐름에서 분석을 위한 강력한 에이전트 기능으로 Tableau Next를 구성했습니다.

_계속해서_ [5단계: Slack 및 메트릭 인사이트 요약 설정 및 관리](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_slack_insights.htm) 진행

## 리소스

- [Agentforce for Analytics 설정](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [Agentforce 직원 에이전트 템플릿에서 에이전트 만들기](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [Einstein에서 계산된 필드 만들기](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [관계 제안](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- 컨시어지: Tableau Next의 Analytics Q&A [제한 사항](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm) 및 [모범 사례](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm)
- [직원 에이전트 액세스 관리](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)