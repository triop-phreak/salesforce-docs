---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cba625c4c6297a4f4c28000f1e343e4ff758fa6fdce284077c0b59432bb7284
title: "2단계: Data Cloud 구성 및 Tableau Next 사용"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 568e3eed6e89171f2989710d1e29292cadfd25ec2e6c20ab3203ff252d5b8322
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 2단계: Data Cloud 구성 및 Tableau Next 사용

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

**이 단계는 누가 수행합니까?** Salesforce 관리자 또는 Tableau Next 관리자 사용 권한 집합이 있는 사용자.

**이 단계 정보:** Tableau Next는 Data 360을 사용하여 모든 데이터를 호스팅하고 관리합니다. Data 360과 Tableau Next 둘 모두를 사용하도록 설정하고 구성한 후에는 사용자에게 해당 사용 권한 집합을 제공해야 합니다.

**참고:** 이 단계에서는 Data 360을 구성하기만 하고 데이터를 추가하지 않습니다. 데이터는 Tableau Next를 사용하는 데 필요하며 이 가이드의 뒷부분에서 추가됩니다.

## Salesforce 설정에서 Tableau Next 사용

**이유:** 이 단계에서는 Tableau Next 사용 권한, 기능 및 데이터를 추가하기 전에 필요한 Tableau Next를 설정합니다.

수행하는 방법

1. '설정'의 '빠른 찾기' 상자에 `Tableau Next`를 입력하고 Tableau Next 설정을 선택합니다.
2. Tableau Next를 설정합니다.
3. Tableau Next의 왼쪽 아래에서 관리를 선택합니다.
4. 설정을 클릭합니다.
5. 베타 커넥터를 사용하도록 설정합니다.

Tableau Next가 이미 사용하도록 설정되어 있는 경우 조직의 누군가가 이미 Marketing Cloud에 대해 Marketing Performance를 설정했을 수 있습니다.

## 사용자에게 Data 360 및 Tableau Next 사용 권한 집합 할당

**이유:** 사용자가 Tableau Next의 데이터에 액세스하려면 Data 360 및 Tableau Next 사용 권한이 모두 필요합니다. 다양한 Tableau Next 사용 권한 집합은 필수 Data 360 사용 권한 집합에 매핑되며 사용자가 Tableau Next 및 Data 360에서 수행할 수 있는 작업을 제어합니다. 이 단계에서는 사용자에게 Tableau Next 및 Data 360 둘 모두의 사용 권한 집합을 할당합니다.

이러한 사용 권한 집합에 필요한 라이선스에 대한 자세한 내용은 [Tableau Next 사용 권한 집합 및 라이선스](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5)를 참조하십시오.

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;"><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 사용 권한 집합</td><td style="font-weight: bold;"><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 사용 권한 집합 설명</td><td style="font-weight: bold;">Data 360 사용 권한 집합 요구 사항</td></tr><tr><td>Tableau Unmetered Admin(무제한 관리자)</td><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 설정에 액세스할 수 있도록 허용하고, 프로덕션 환경에서 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 기능에 대한 편집 권한을 허용합니다. 무제한 분석 인사이트 및 에이전트 분석 워크로드에 액세스할 수 있는 권한이 포함됩니다.</td><td>Data Cloud 건축사</td></tr><tr><td>Tableau Unmetered Platform Analyst(무제한 플랫폼 분석가)</td><td>프로덕션 조직에서 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 기능에 대한 편집 권한을 허용합니다. 무제한 분석 인사이트 및 에이전트 분석 워크로드에 액세스할 수 있는 권한이 포함됩니다.</td><td>Data Cloud 건축사</td></tr><tr><td>Tableau Unmetered Self-Service Analyst(무제한 셀프 서비스 분석가)</td><td>개별 조직에서 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 기능에 대한 편집 권한을 허용하고 프로덕션 조직에서 보기 전용 권한을 허용합니다. 무제한 분석 인사이트 및 에이전트 분석 워크로드에 액세스할 수 있는 권한이 포함됩니다.</td><td>Data Cloud 사용자</td></tr><tr><td>Tableau Unmetered Self-Service Consumer(무제한 셀프 서비스 소비자)</td><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 기능에 대한 보기 전용 권한을 허용합니다. 무제한 분석 인사이트 및 에이전트 분석 워크로드에 액세스할 수 있는 권한이 포함됩니다.</td><td>Data Cloud 사용자</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Consumer(Unmetered)(무제한 소비자)</td><td>사용자는 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 대시보드, 작업 영역 및 메트릭을 볼 수 있습니다. 무제한 분석 인사이트 및 에이전트 분석 워크로드에 액세스할 수 있는 권한이 포함됩니다.</td><td>Data Cloud 사용자</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Admin(관리자)</td><td>사용자가 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>를 설정하고 사용자에게 사용 권한을 할당할 수 있으며, 프로덕션 환경에서 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 기능에 대한 편집 권한이 있습니다.</td><td>Data Cloud 건축사</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Platform Analyst(플랫폼 분석가)</td><td>사용자는 프로덕션 환경에서 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 기능에 대한 편집 권한을 갖습니다.</td><td>Data Cloud 건축사</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Self-Service Analyst(셀프 서비스 분석가)</td><td>사용자는 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 대시보드, 작업 영역 및 메트릭을 볼 수 있습니다.</td><td>Data Cloud 사용자</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Consumer(소비자)</td><td>사용자는 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 대시보드, 작업 영역 및 메트릭을 볼 수 있습니다.</td><td>Data Cloud 사용자</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Limited Consumer(제한된 소비자)</td><td>사용자는 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 인텔리전스 앱에 대한 읽기 전용 권한을 갖습니다.</td><td>Data Cloud 사용자</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Included App(포함된 앱)</td><td>. 사용자는 미리 패키지된 <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 분석을 볼 수 있습니다.</td><td>Data Cloud 사용자</td></tr></tbody></table>

수행하는 방법

사용 권한을 할당하기 전에 사용자 목록을 만들고 위 표를 사용하여 각 사용자에게 필요한 Tableau Next 사용 권한 집합과 해당 Data Cloud 사용 권한 집합을 매핑하십시오.

1. '설정'의 '빠른 찾기' 상자에 `Users`를 입력하고 사용자를 선택합니다.
2. 사용자를 선택하고 권한 집합 할당을 클릭합니다.
3. 할당 편집을 클릭합니다.
4. 위 표에서 해당 사용자에 대해 설정된 Tableau Next 사용 권한을 선택합니다.
5. Data Cloud 건축사 사용 권한 집합을 선택하고 추가를 클릭합니다.
6. Tableau Next 관리자 또는 Tableau Next Unmetered Admin(무제한 관리자) 사용 권한 집합을 선택하고 추가를 클릭합니다.
7. 작업 내용을 저장합니다.

목록의 각 사용자에 대해 이 단계를 반복합니다.

### 사용 권한 집합으로 사용자 추가

많은 사용자에게 사용 권한을 할당해야 하는 경우 한 번에 여러 사용자를 사용 권한 집합에 추가할 수 있습니다. 이렇게 하려면 Tableau Next 및 Data 360에서 필요한 사용 권한 집합별로 사용자를 그룹화한 다음, 해당 사용자를 Tableau Next 플랫폼 분석가 및 Data Cloud 건축사 사용 권한 집합에 모두 추가해야 합니다.

1. '설정'의 '빠른 찾기' 상자에 `Permission`을 입력하고 권한 집합을 선택합니다.
2. 적절한 Tableau Next 사용 권한 집합을 선택합니다.
3. 할당 관리를 클릭합니다.
4. 할당 추가를 클릭합니다.
5. 이름 옆의 확인란을 선택하여 한 명 이상의 사용자를 선택합니다.
6. 할당을 클릭합니다.
7. 동일한 사용자에 대해 이러한 단계를 다시 수행하고 적절한 Data Cloud 사용 권한 집합을 선택합니다.

## 수고하셨습니다!

축하합니다! 이제 Salesforce 조직에 Data Cloud 및 Tableau Next가 있고, Data Cloud 및 Tableau Next 사용 권한이 있는 사용자가 있습니다. 이후 단계에서 Data Cloud에 데이터를 추가할 예정입니다. Tableau Next를 돋보이게 하는 기능을 구성하려면 다음 단계를 계속 진행하십시오.

_계속해서_ [3단계: 생성형 AI 사용](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_enable_gen_ai.htm) 진행

## 리소스

- [Data Cloud 사용 권한 집합](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Data 360의 데이터 원본 구성](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Tableau Next 사용 권한 집합 및 라이선스](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) 및 [사용자에게 Tableau Next 사용 권한 집합 할당](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- 동영상: [Tableau Next 관리자 설정](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)