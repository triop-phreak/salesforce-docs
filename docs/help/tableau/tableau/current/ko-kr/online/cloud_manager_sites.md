---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c1a52d165696915c8a6c2f1e62ec99c6acb79c9ab48633b19db7173df599f90
title: 사이트 추가, 이름 변경, 삭제 또는 활성화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e19a8230ce93258744b2f4016424e0233e8f87362a4a2d1c26b3293614bb3dd
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트 추가, 이름 변경, 삭제 또는 활성화

TCM(Tableau Cloud Manager)에서 관리하는 사이트는 조직 내의 Tableau Cloud 사이트에 해당합니다. 기본적으로 한 테넌트에 최대 3개의 사이트를 포함할 수 있지만 이 용량은 라이선스 유형에 따라 증가합니다. [Enterprise](https://help.tableau.com/current/online/ko-kr/to_tab_enterprise_features.htm) 라이선스의 경우 최대 10개 사이트 그리고 [Tableau+](https://help.tableau.com/current/online/ko-kr/to_tab_plus_features.htm) 라이선스의 경우 최대 50개로 증가합니다.

**참고:** 다중 사이트 파일럿 프로그램 고객은 Tableau Cloud Manager를 사용하여 여러 사이트를 관리할 수 없습니다. 기능의 사용 여부에 대한 자세한 내용은 Tableau 계정 담당자에게 문의하십시오.

사이트 페이지에는 사이트 위치, 사용자 수, 저장소 사용량 등 테넌트의 각 사이트에 대한 데이터가 포함되어 있습니다. TCM을 사용하면 사이트와 사용자를 관리할 수 있지만 관리 대상이 콘텐츠 및 사이트 설정의 거버넌스까지 확장되지는 않습니다. 이러한 기능의 사용은 사이트 수준에서 필요한 액세스 권한과 사용 권한이 있는 사이트 관리자 역할의 사용자로 한정됩니다.

이 항목에서는 TCM에서 새 사이트를 추가하고 기존 사이트를 수정하는 단계를 안내합니다.

## 사이트 추가

Cloud 관리자는 새 사이트를 추가하여 Tableau Cloud 내에서 조직의 역량을 확장할 수 있습니다. Tableau에서는 고유한 사용자 집합과 해당 콘텐츠를 다른 것과 별도로 관리해야 하는 경우 사이트를 만드는 것을 권장합니다. 다음 시나리오의 경우 사이트를 만드는 것이 좋습니다.

- **환경 분리:** 개발, 테스트 및 프로덕션 환경을 구별하려는 경우입니다.
- **프로젝트 격리:** 기밀성이 요구되거나 기존 프로젝트와 독립적인 프로젝트의 경우입니다.
- **지역별 요구 사항:** 새로운 지역으로 확장하거나 특정 데이터 상주 및 개인 정보 보호법을 준수하려는 경우입니다.

사이트를 추가하려면 다음 단계를 수행합니다.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 사이트 페이지에서 새 사이트를 클릭합니다.
3. 새 사이트 대화 상자에서 다음 필드를 완성합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/tcm_sites_new.png)
    
    1. **사이트 이름:** Tableau Cloud 사이트의 이름입니다. 사이트 이름은 조직의 이름이거나 영업, 마케팅 등 특정 팀의 이름일 수 있습니다. 쉽게 알 수 있는 이름을 제공하면 사용자는 사이트의 의도된 목적을 빠르게 이해할 수 있습니다.
        
        - 테넌트를 호스팅하는 TCM(Tableau Cloud Manager) 및 Tableau Cloud 포드 내에서 고유해야 합니다.
        - 유니코드 문자, 숫자 및 `!@$%*.?-_,'()&/:#` 문자만 포함할 수 있습니다.
        - 80자를 초과할 수 없습니다.
    2. **사이트 URI:** 사용자가 사이트에 로그인하기 위해 입력하는 URI(Uniform Resource Identifier)입니다.
        
        - 모든 Tableau Cloud 포드에서 고유해야 합니다.
        - 문자(`A-Z`, `a-z`), 숫자(`0-9`), 하이픈(`-`) 또는 밑줄(`_`)만 포함할 수 있습니다.
        - 문자 또는 숫자로 시작하고 끝나야 합니다.
    3. **사이트 위치:** Tableau Cloud 사이트가 호스팅되는 지역 또는 포드입니다. 사용자 기반에 가장 가까운 위치를 선택하는 것이 좋습니다.
    4. **초기 사이트 관리자:** 초기 사이트 관리자의 이메일 주소입니다. 사이트에 대한 분석 및 설정에 액세스하려면 자신을 초기 사이트 관리자로 추가해야 합니다. 나중에 다른 사이트 관리자를 추가할 수 있습니다.
4. 값을 검토하고 만들기를 클릭합니다.

초기 사이트 관리자는 사이트에 로그인하는 단계가 포함된 이메일을 받게 됩니다. 자세한 내용은 [Tableau Cloud에 로그인](https://help.tableau.com/current/online/ko-kr/to_signin.htm)을 참조하십시오.

### 사이트 인증 수정

사이트 관리자만이 사이트 수준에서 사이트 인증을 직접 구성할 수 있습니다. Cloud 관리자인 경우 인증 설정을 변경하려면 사이트 관리자 권한도 있어야 합니다. 자세한 내용은 [Tableau Cloud 사이트에 대한 인증 구성](https://help.tableau.com/current/online/ko-kr/cloud_manager_auth.htm#configure-site-auth)을 참조하십시오.

### 새 사이트를 추가할 수 없음

테넌트에 사이트를 추가할 때 다음 오류가 표시됩니다.

_'사용 가능한 용량이 부족하여 사이트를 만들 수 없습니다. 기본 사이트 제한을 편집하거나 클라우드 제한을 사용자 지정한 후 다시 시도하십시오.'_

이 문제는 새 사이트를 만드는 데 사용할 수 있는 최소 용량이 충분하지 않은 경우에 발생할 수 있습니다. 테넌트 내의 모든 사이트는 정상적으로 작동하기 위해 최소한의 용량이 할당되어야 합니다. 이 문제를 해결하려면 테이블에서 최소 용량 제한(Tableau에 정의됨)을 검토하고 새 사이트에서 사용할 수 있는 용량을 더 확보해야 합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>용량 유형</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>최소 용량 제한</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">추출 동시성</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">추출 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">구독 동시성</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">게시 API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">흐름 동시성</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL 데이터 서비스 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">비주얼리제이션(용량 기반 모델로 라이선스가 부여된 경우)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse 요약문(용량 기반 모델로 라이선스가 부여된 경우)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

용량을 추가로 확보하려면 다른 사이트의 용량을 이동하여 할당되지 않은 용량을 늘리는 것이 좋습니다.

1. Cloud 관리자로 [Tableau Cloud Manager](https://cloudmanager.tableau.com/)에 로그인합니다.
2. 왼쪽 탐색 패널에서 용량 페이지로 이동합니다.
3. 용량 페이지에서 사이트 제한 사용자 지정 단추를 클릭합니다.
4. 사용 가능한 용량을 보유한 사이트 및 용량 유형을 식별합니다.
5. 값을 입력하거나 용량 유형 옆에 있는 아래쪽 화살표 단추를 선택하여 용량 제한을 줄입니다.
6. 완료하면 저장을 클릭합니다.

용량 제한을 사용자 지정하여 사용 가능한 용량을 확보한 후, 새 사이트를 다시 추가합니다. 사이트 추가에 대한 자세한 내용은 [사이트 추가, 이름 변경, 삭제 또는 활성화](#)를 참조하십시오.

## 사이트 이름 바꾸기

조직 변경 내용을 반영하기 위해 사이트 이름을 바꿀 수 있습니다. 사이트 이름을 바꾸면 사이트 URI(Uniform Resource Identifier)가 업데이트되고 기존 사이트 참조가 무효화됩니다.

**중요:** 사이트 이름을 변경하면 모든 사이트 콘텐츠에 대한 액세스에 영향을 미쳐 프로세스가 중단될 수 있습니다. 변경 후에는 사이트 관리자 및 사용자에게 책갈피, 내장된 뷰 및 외부 앱을 새 사이트 URI로 업데이트하도록 지시해야 합니다.

먼저 테스트 사이트의 이름을 변경하여 영향을 파악합니다. 프로덕션 사이트의 이름을 바꾸기 전에 테스트하면 링크와 앱이 작동하는지 확인하고 사용자에게 대비할 수 있는 시간을 제공할 수 있습니다.

사이트 이름을 바꾸려면 다음 단계를 수행합니다.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 사이트 페이지에서 이름을 바꿀 사이트를 선택합니다.
3. 동작 메뉴 또는 말줄임표 아이콘(**...**)을 클릭하고 이름 바꾸기를 선택합니다.
4. 사이트 이름 바꾸기 대화 상자에서 다음 필드를 채웁니다.
    
    1. **새 사이트 이름:** Tableau Cloud 사이트의 새 이름입니다.
        
        - 테넌트를 호스팅하는 TCM(Tableau Cloud Manager) 및 Tableau Cloud 포드 내에서 고유해야 합니다.
        - 유니코드 문자, 숫자 및 `!@$%*.?-_,'()&/:#` 문자만 포함할 수 있습니다.
        - 80자를 초과할 수 없습니다.
    2. **새 사이트 URI:** 사용자가 사이트에 로그인하기 위해 입력하는 새 URI입니다. 이 URI는 새 사이트 이름과 일치하도록 자동으로 업데이트되지만 사용자 지정 값을 입력할 수도 있습니다.
        
        - 모든 Tableau Cloud 포드에서 고유해야 합니다.
        - 문자(`A-Z`, `a-z`), 숫자(`0-9`), 하이픈(`-`) 또는 밑줄(`_`)만 포함할 수 있습니다.
        - 문자 또는 숫자로 시작하고 끝나야 합니다.
5. 값을 검토하고 이름 바꾸기를 클릭합니다.

## 사이트 삭제

사이트를 삭제하면 즉시 비활성화되고 30일 후에 삭제되도록 예약됩니다. 이 기간 동안 사용자는 사이트에 액세스할 수 없지만 30일 이내에 언제든지 다시 활성화할 수 있습니다. 삭제를 진행하기 전에 사이트 관리자는 필요한 모든 통합 문서와 데이터 원본을 백업하도록 콘텐츠 소유자에게 알려야 합니다. 30일 후에는 사이트 삭제를 되돌릴 수 없으며 게시된 모든 콘텐츠가 영구적으로 제거됩니다.

**참고:** 실수로 사이트를 삭제한 경우 사이트를 다시 활성화하기 전에 작업이 완료될 때까지 최대 24시간을 기다려야 할 수 있습니다.

사이트를 삭제하려면 다음 단계를 수행합니다.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 사이트 페이지로 이동하고 삭제할 사이트 옆의 확인란을 선택합니다.
3. 동작 메뉴 또는 말줄임표 아이콘(**...**)을 클릭하고 삭제를 선택합니다.
4. 확인 대화 상자에서 삭제를 클릭합니다. 사이트가 삭제될 예정이라는 알림이 나타납니다.

사이트 삭제가 예약되면 '삭제 보류 중' 상태가 반영되고 삭제 직후 Cloud Manager의 사이트 페이지에서 제거됩니다. 삭제까지 남은 일수를 보려면 상태 열의 정보 아이콘 위로 마우스오버합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/tcm_sites_delete_info.png)

## 사이트 활성화

Cloud 관리자는 30일 이내에 삭제 예정인 사이트를 활성화하여 영구 제거를 방지하고 계속해서 사용할 수 있습니다.

사이트를 활성화하려면 다음 단계를 수행합니다.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 사이트 페이지로 이동하고 활성화할 사이트 옆의 확인란을 선택합니다.
3. 동작 메뉴 또는 말줄임표 아이콘(**...**)을 클릭하고 활성화를 선택합니다.
4. 확인 대화 상자에서 활성화를 클릭합니다.

사이트가 활성화되면 '활성' 상태가 반영되어 사용자가 다시 액세스할 수 있게 됩니다. 사이트를 활성화하면 변경 사항 없이 기존 통합 문서와 데이터 원본이 모두 보존됩니다.

### 사용자 활성화 및 사이트 역할

사이트를 활성화하면 사용자는 사이트 삭제가 예약되기 전에 보유했던 역할로 복원됩니다. 일시 중단된 상태에서 다른 사이트에서 라이선스를 소비하는 등 사용 가능한 라이선스가 충분하지 않은 경우 사용 가능한 라이선스 수가 소진될 때까지 사용자가 추가됩니다. 나머지 사용자는 사이트에 대해 라이선스 없음 상태가 됩니다.

영향을 받은 사용자에게 라이선스를 부여하려면 사이트 전체에서 사이트 역할 제한을 조정해야 합니다. 자세한 내용은 [사이트 역할 제한 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_site_role_limit.htm)를 참조하십시오.