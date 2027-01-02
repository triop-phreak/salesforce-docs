---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff7e4592de9cb2ca23bb7dce643d291dfdbc9a6af31ac42821e251fa65febecf
title: 웹에서 흐름 만들기 및 상호 작용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/web_author_flows.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/web_author_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f3ba25b9eb68c432c99ec196cd80aacb76e806cbcbbe01b519c80d19939098a
description: Create and interact with flows on the web in Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 웹에서 흐름 만들기 및 상호 작용

버전 2020.4부터 Tableau Server 에서 흐름을 만들고 상호 작용하여 데이터를 정리하고 준비할 수 있습니다. 데이터에 연결하거나, 새 흐름을 만들거나, 기존 흐름을 편집하는 경우 작업하는 동안 몇 초마다 자동으로 저장됩니다. 사용자만 사용할 수 있는 초안 흐름을 만들거나 다른 사람이 사용할 수 있도록 흐름을 게시할 수 있습니다. 웹에서 바로 개별 흐름을 실행하거나 Data Management가 있는 경우 Tableau Prep Conductor를 사용하여 일정에 따라 흐름을 자동으로 실행할 수 있습니다. 자세한 내용은 [웹에서의 Tableau Prep](https://help.tableau.com/current/server-linux/ko-kr/prep_web_auth.htm)을 참조하십시오.

Tableau Server에서 Tableau Prep 흐름 작성 프로세스를 구성하는 것에 대한 자세한 내용은 [Tableau Prep 흐름 작성](https://help.tableau.com/current/server-linux/ko-kr/server_process_prep_flow_authoring.htm)을 참조하십시오.

이 문서에 설명된 작업을 완료하여 웹에서 흐름 및 기타 흐름을 작성하는 기능을 사용하도록 설정합니다.

## 사이트에 대한 흐름 웹 작성 설정 또는 해제

이 옵션은 기본적으로 사용되며 사용자가 Tableau Server 또는 Tableau Cloud에서 흐름을 만들고 편집할 수 있는지 여부를 제어합니다.

1. 웹 브라우저에서 서버에 관리자로 로그인하고 사이트로 이동한 다음 설정을 클릭합니다.
2. **웹 작성** 섹션에서 흐름을 지우거나 선택합니다. 사용자가 브라우저에서 흐름을 편집할 수 있도록 허용하여 이 기능을 설정하거나 해제합니다.
    
    ![웹 작성 설정 및 '흐름. 사용자가 브라우저에서 흐름을 편집할 수 있도록 허용' 확인란이 선택 및 하이라이트되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_pwa_admin.png)
3. 변경 사항을 즉시 적용하려면 서버를 다시 시작합니다. 그렇지 않은 경우에는 서버 세션 캐싱이 만료된 후나 사용자가 로그아웃한 후 다음번에 로그인할 때 변경 내용이 적용됩니다.

## 연결된 작업 사용

_Tableau Cloud 및 Tableau Server 버전 2021.3 이상에서 지원됩니다._

연결된 작업 옵션을 사용하여 최대 20개의 흐름이 순차적으로 하나씩 실행되도록 예약할 수 있습니다. 연결된 작업은 연결된 작업 옵션을 선택한 상태에서 일정에 따라서만 실행할 수 있습니다. 연결된 작업 설정에 대한 자세한 내용은 연결된 작업 예약을 참조하십시오.

버전 2022.1부터 연결된 작업은 서버 설정에서 새로운 흐름 예약을 만들 때마다 기본적으로 사용되도록 설정됩니다. 이전 버전에서는 관리자가 먼저 옵션을 사용하도록 설정해야 합니다.

사이트가 여러 개인 경우 아래에 설명된 확인란을 선택 취소하여 개별 사이트에 대해 연결된 작업을 해제할 수 있습니다.

연결된 작업이 예약된 후 이 설정이 해제되면 실행 중인 모든 작업이 완료되고 예약되어 있는 연결된 작업이 숨겨지며 예약된 작업 탭에 더 이상 표시되지 않습니다.

**연결된 작업 사용**(버전 2021.4 이하)

1. 웹 브라우저에서 서버에 관리자로 로그인하고 흐름에 대해 연결된 작업을 사용하도록 설정하려는 사이트로 이동합니다. 해당 사이트에서 설정을 클릭합니다.
2. **연결된 작업** 섹션에서 사용자가 연결된 작업을 예약하도록 허용을 선택합니다. 이렇게 하면 연결된 작업을 실행할 일정을 관리자가 구성할 수 있습니다.
3. 사용자가 \[지금 실행\]을 사용하여 연결된 작업을 수동으로 실행하도록 허용을 선택하여 사용자가 지금 실행을 사용하여 연결된 흐름 작업을 실행할 수 있도록 합니다.
    
    ![연결된 작업의 일정 예약 또는 수동 실행을 가능하게 하는 두 개의 확인란이 있는 사이트 설정입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks_settings.png)

## 흐름 매개 변수 사용

매개 변수가 포함된 흐름을 사용자가 예약하고 실행할 수 있습니다. 사용자는 매개 변수를 사용하여 흐름을 확장할 수 있습니다. 한 번 작성한 다음 다른 데이터 시나리오를 수용하도록 매개 변수 값을 변경하면 됩니다.  

파일 이름 및 경로 또는 테이블 이름에 대한 입력 단계에서 또는 사용자 지정 SQL 쿼리를 사용할 때, 파일 이름 및 경로와 테이블 이름에 대한 출력 단계와 필터 또는 계산된 값에 대한 모든 단계 유형에서 매개 변수를 입력할 수 있습니다.

Tableau Prep Builder 및 Tableau Cloud 버전 2023.2부터 흐름 출력 이름에 시스템 매개 변수를 추가하여 흐름 실행 시작 날짜 및 시간을 자동으로 포함할 수 있습니다.

흐름 매개 변수 설정을 서버 수준에서 적용하여 Tableau Server의 모든 사이트를 포함할 수 있습니다. 사이트 수준에서 설정을 사용하지 않도록 설정하여 특정 사이트만 포함할 수도 있습니다.

흐름에서 매개 변수를 사용하는 방법에 대한 자세한 내용은 Tableau Prep 도움말에서 [매개 변수 만들기 및 흐름에서 사용](https://help.tableau.com/current/prep/ko-kr/prep_parameters.htm)을 참조하십시오.

1. 웹 브라우저에서 서버에 관리자로 로그인하고 흐름 매개 변수를 사용하도록 설정하려는 사이트로 이동합니다. 해당 사이트에서 설정을 클릭합니다.
2. **흐름 매개 변수** 섹션에서 사용자가 매개 변수를 사용하는 흐름을 실행하고 예약하도록 허용을 선택하여 기능을 사용하도록 설정합니다.
3. (버전 2023.2 이상) 사용자가 파일 및 게시된 데이터 원본 출력 유형에 대해 런타임 시 흐름 출력 이름에 날짜 또는 타임스탬프를 추가할 수 있도록 하려면 타임스탬프와 같은 시스템 생성 매개 변수를 출력 이름에 적용할 수 있도록 허용을 선택합니다.
4. 모든 입력을 수락할 수 있는 매개 변수 허용을 선택하여 흐름을 실행하는 모든 사용자가 런타임 시 매개 변수 값을 입력할 수 있도록 합니다.
    
    > [!IMPORTANT]
    > 
    > **중요**: 이 옵션을 설정하면 흐름 사용자가 매개 변수에 값을 입력할 수 있으므로 사용자가 액세스해서는 안 되는 데이터가 노출될 가능성이 있습니다.
    
    이 옵션을 선택하지 않는 경우 사용자는 미리 정의된 매개 변수 값 목록에서만 선택할 수 있고 모든 값을 수락하는 매개 변수가 포함된 흐름을 실행하거나 실행을 예약할 수 없습니다.
    
    ![흐름 매개 변수 대화 상자입니다. '사용자가 매개 변수를 사용하는 흐름을 실행하고 예약하도록 허용', '타임스탬프와 같은 시스템 생성 매개 변수를 출력 이름에 적용할 수 있도록 허용', '모든 입력을 수락할 수 있는 매개 변수 허용' 확인란이 모두 선택되어 있습니다. ](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_parameters_settings.png)

## Tableau Prep Conductor 사용

Data Management 라이선스가 있는 경우 사용자가 Tableau Server 및 Tableau Cloud에서 흐름을 예약하고 추적하도록 하려면 이 옵션을 사용합니다. Tableau Prep Conductor의 추가 구성 요구 사항에 대한 자세한 내용은 [Tableau Prep Conductor](https://help.tableau.com/current/server/ko-kr/server_process_prep_conductor.htm)를 참조하십시오.

1. 웹 브라우저에서 서버에 관리자로 로그인하고 Tableau Prep Conductor 기능을 사용하도록 설정하려는 사이트로 이동합니다. 해당 사이트에서 설정을 클릭합니다.
2. **Tableau Prep Conductor** 섹션에서 사용자가 흐름을 예약하고 모니터링할 수 있도록 허용을 선택하여 기능을 활성화합니다.
    
    ![Tableau Prep Conductor 설정에서 '사용자가 흐름을 예약하고 모니터링할 수 있도록 허용' 확인란이 선택되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_pwa_admin3.png)

## 지금 실행 사용

사용자 또는 관리자만 지금 실행 옵션을 사용하여 수동으로 흐름을 실행할 수 있는지 여부를 제어합니다. 흐름을 수동으로 실행할 때는 Data Management가 필요하지 않습니다.

1. 웹 브라우저에서 서버에 관리자로 로그인하고 흐름에 대해 지금 실행 기능을 사용하도록 설정하려는 사이트로 이동합니다. 해당 사이트에서 설정을 클릭합니다.
2. **지금 실행** 섹션에서 사용자가 \[지금 실행\]을 사용하여 수동으로 작업을 실행하도록 허용을 선택하여 기능을 활성화합니다.
    
    ![지금 실행 설정에서 '사용자가 \[지금 실행\]을 사용하여 수동으로 작업을 실행하도록 허용' 확인란이 선택되어 있습니다.](Img/prep_pwa_admin2.png)
    
    서버 관리자만 수동으로 흐름을 실행할 수 있는 경우 이 확인란의 선택을 취소합니다.

## 흐름 구독

성공적인 흐름 실행의 예약된 작업에 대한 흐름 알림을 사용자에게 전송할지 여부를 제어합니다. 알림을 사용하려면 Data Management가 필요합니다.

1. 웹 브라우저에서 서버에 관리자로 로그인하고 흐름 구독을 사용하도록 설정하려는 사이트로 이동합니다. 해당 사이트에서 설정을 클릭합니다.
2. **흐름 구독** 섹션에서 사용자가 흐름 출력 데이터를 포함하는 이메일을 보내거나 받도록 허용을 선택하여 기능을 사용하도록 설정합니다. ![이메일 알림을 보내고 받기 위한 확인란이 선택된 흐름 구독 사이트 설정입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_conductor_subscribe_site.png)
    
    **참고**: .csv 또는 .xlsx 파일 유형을 이메일에 첨부하는 옵션은 온프레미스 환경에서만 사용할 수 있습니다.

## Tableau Prep 확장 프로그램 사용

_버전 2021.2.0부터 Tableau Server 및 Tableau Cloud에서 지원됨_

사용자가 흐름에 있는 데이터에 대해 예측 모델을 실행하기 위해 Einstein Discovery에 연결할 수 있는지 여부를 제어하려면 이 옵션을 설정합니다.

Einstein Discovery 기반 모델을 사용하여 웹에서 흐름을 작성할 때 흐름의 데이터에 대해 대량 점수 예측을 수행할 수 있습니다. 예측은 의사 결정을 위한 정보를 얻고 비즈니스 결과를 개선하기 위한 동작을 수행하는 데 도움이 될 수 있습니다.

흐름에 예측을 포함하려면 추가 설정을 구성해야 합니다. 자세한 내용은 [흐름에 Einstein Discovery 예측 추가](https://help.tableau.com/current/prep/ko-kr/prep_predictions.htm) 및 [Einstein Discovery 통합 구성](https://help.tableau.com/current/server/ko-kr/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions)을 참조하십시오.

1. 웹 브라우저에서 서버에 관리자로 로그인하고 Tableau Prep 확장 프로그램을 사용하도록 설정하려는 사이트로 이동합니다. 해당 사이트에서 설정 > 확장 프로그램을 클릭합니다.
2. **Tableau Prep 확장 프로그램** 섹션에서 사용자가 Einstein Discovery에 연결할 수 있도록 허용을 선택하여 기능을 활성화합니다.
    
    ![Tableau Prep 확장 프로그램을 설명하는 텍스트 상자입니다. '사용자가 Einstein Discovery에 연결할 수 있도록 허용' 확인란이 선택되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_pwa_admin_einstein_discovery.png)

## 자동 저장 설정 또는 해제

기본적으로 이 기능은 몇 초 간격으로 사용자의 흐름 작업을 자동으로 저장합니다.

권장되지 않지만 관리자는 Tableau Server REST API 메서드 "사이트 업데이트" 및 `flowAutoSaveEnabled` 설정을 사용하여 사이트에서 자동 저장을 사용하지 않도록 설정할 수 있습니다. 자세한 내용은 [Tableau Server REST API 사이트 메서드: 사이트 업데이트(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_sites.htm#update_site)를 참조하십시오. 웹의 자동 저장에 대한 자세한 내용은 [자동 저장 설정 또는 해제](#autosave)을 참조하십시오.

사이트 설정 구성에 대한 자세한 내용은 Tableau Server 도움말에서 [사이트 설정 참조](https://help.tableau.com/current/server/ko-kr/sites_add.htm)를 참조하십시오.

## 이 섹션의 다른 문서