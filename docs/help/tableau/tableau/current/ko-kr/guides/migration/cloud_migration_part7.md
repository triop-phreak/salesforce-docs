---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a40e68055ea82a9b3907605c0f5943a398cab91fe3c0bcf172ece96c28cb405
title: 최종 사용자 마이그레이션 검사 목록
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd5ed0d820c8a4b6dec240b8d472ea0c5c505c66651e4165f29a23f9c467aa5c
description: 본 문서는 Tableau Cloud 수동 마이그레이션 가이드입니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 최종 사용자 마이그레이션 검사 목록

본 문서는 [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)입니다. 이 가이드에서는 사용자가 100명 미만인 Tableau Server 배포를 Tableau Cloud로 수동으로 마이그레이션하는 방법을 설명합니다.

Tableau Cloud를 시작합니다!

이 섹션은 Tableau 관리자가 최근 Tableau Server 환경을 Tableau의 완전 관리형 분석 플랫폼인 [Tableau Cloud](https://online.tableau.com/)로 마이그레이션한 사용자를 위한 것입니다.

마이그레이션 도중 Tableau Cloud로 원활하게 전환하려면 몇 분의 시간을 할애하여 다음 작업을 완료해야 합니다. Tableau Server에서 아래 기능 중 하나를 사용하고 있다면 Tableau Cloud에서 다시 만들어야 합니다. 이 목록을 검토하여 어떤 기능을 다시 만들어야 하는지 파악하고 제공된 단계에 따라 만드십시오!

이러한 항목을 마이그레이션하는 동안 Tableau 관리자와 협력하여 Tableau Server와 Tableau Cloud에 모두 액세스해야 합니다.

- **URL 동작**: Tableau Cloud URL을 가리키도록 Tableau Server에서 시작된 URL 동작을 업데이트해야 합니다. 또는 업데이트된 필드 변수를 사용할 수 있습니다. [URL 동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions_url.htm)을 참조하십시오.
- **구독**: Tableau Cloud 사이트에서 뷰, 통합 문서 및 흐름을 다시 구독해야 합니다. [뷰 또는 통합 문서에 대한 구독 만들기](https://help.tableau.com/current/online/ko-kr/subscribe_user.htm)를 참조하십시오.
- **사용자 지정 뷰**: 사용자 지정 뷰는 선택 항목 및 필터가 적용된 뷰의 복사본입니다. Tableau Cloud 사이트에서 사용자 지정 뷰를 다시 적용해야 합니다. [사용자 지정 뷰 사용](https://help.tableau.com/current/pro/desktop/ko-kr/customview.htm)을 참조하십시오.
- **행 수준 보안**: 마이그레이션 중에 사용자 및 그룹 이름이 변경될 수 있습니다. Tableau 데이터 정책, 데이터 원본 또는 통합 문서 내의 행 수준 보안 솔루션에 그룹 및 사용자 이름을 사용한 경우 마이그레이션 후에 업데이트해야 합니다.
- **데이터에 질문(Ask Data) 렌즈**: Tableau Cloud에서 데이터에 질문(Ask Data) 렌즈를 다시 구성해야 합니다. [데이터에 질문의 초점을 특정 대상에 맞추는 렌즈 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_lenses.htm)를 참조하십시오.
- **즐겨찾기**: 즐겨찾기를 다시 만들어야 합니다. 내장된 데이터 원본을 제외한 모든 유형의 콘텐츠를 즐겨찾기에 추가할 수 있습니다. [즐겨찾기 표시](https://help.tableau.com/current/pro/desktop/ko-kr/favorites.htm)를 참조하십시오.
- **모음**: Tableau Cloud에서 사용자가 모음을 다시 만들어야 합니다.
- **사용자 계정 설정**: 이메일 설정 및 사용자 인터페이스 옵션을 업데이트합니다. [계정 설정 관리](https://help.tableau.com/current/pro/desktop/ko-kr/useracct.htm)를 참조하십시오.
- **데이터 원본의 저장된 자격 증명**: 이전에 저장된 자격 증명을 포함했던 모든 데이터 원본 및 흐름을 업데이트해야 합니다. [데이터 연결을 위한 저장된 자격 증명 관리](https://help.tableau.com/current/pro/desktop/ko-kr/manage_stored_credentials.htm)를 참조하십시오.
- **웹후크**: Tableau Cloud에서 웹후크를 다시 만들어야 합니다. [Tableau 웹후크](https://help.tableau.com/current/developer/webhooks/ko-kr/index.html)를 참조하십시오.
- **내장 솔루션**: Tableau Server 뷰가 다른 응용 프로그램에 내장되어 있는 경우 Tableau Cloud 구성을 사용하려면 해당 솔루션을 업데이트해야 합니다. 여기에는 콘텐츠 항목의 URL, 웹 페이지와 항목의 상호 작용 방식, 비주얼리제이션에 대한 인증 등이 포함되지만 이에 국한되지 않습니다.
- **대시보드 확장 프로그램**: 사용 사례에 따라 대시보드 확장 프로그램을 새로운 Tableau Cloud 환경에 맞게 조정해야 할 수도 있습니다. [대시보드 확장 프로그램](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_extensions.htm)을 참조하십시오. Tableau 관리자가 [클라우드 사이트에서 대시보드 확장 프로그램 지원을 설정](https://help.tableau.com/current/online/ko-kr/dashboard_extensions_server.htm)해야 할 수도 있습니다.
- **Data Management**: 이전에 구매한 Data Management를 통하거나 Tableau Enterprise를 구매하여 조직에 Data Management 기능이 있는 경우 데이터 품질 경고 및 필드 설명을 업데이트해야 합니다. [가상 연결 및 데이터 정책](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm)을 참조하십시오.

## 마이그레이션 워크플로우

이 가이드는 Tableau Cloud로 마이그레이션하기 위한 단계별 프로세스에 따라 구성되어 있습니다.

1. [마이그레이션 계획](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part1.htm)
2. [Tableau Cloud 사이트 만들기 및 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2.htm)
3. [가상 연결 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2-5.htm)
4. [데이터 원본, 통합 문서 및 Prep 흐름을 Tableau Cloud로 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part3.htm)
5. [Tableau Cloud용 새로 고침 일정 다시 만들기](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part4.htm)
6. [마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part5.htm)
7. [Tableau Cloud에 나머지 사용자 추가](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part6.htm)
8. **현재 위치**: 사용자 마이그레이션 검사 목록