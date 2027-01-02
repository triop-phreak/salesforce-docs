---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9e3dc0aa1fbf4a501af29c1cc7c812849f54bde172b7b501945c7ede45349ae
title: 데이터 설명의 분석된 필드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04478e438600a4d4076afa978021e60e6e0d0eb2319df0432c1ae944b9c212d2
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 설명의 분석된 필드

데이터 설명은 대시보드나 시트에서 통계 분석을 실행하여 이상값인 마크를 찾거나, 구체적으로 선택한 마크에 대해 통계 분석을 수행합니다. 또한 분석에서는 현재 뷰에 표시되지 않은 데이터 원본의 관련 데이터 요소도 고려합니다.

데이터 설명은 분석에서 데이터 원본의 어떤 열도 포함하지 않을 수 있습니다. 많은 경우 특정 유형의 필드는 분석에서 자동으로 제외됩니다. 자세한 내용은 [기본적으로 제외되는 필드](#DefaultExcFields)를 참조하십시오.

![데이터 설명의 분석된 필드 보기입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/explaindata_viewfields.gif)

**참고**: 고유 값이 500개 이상인 차원은 분석에 고려되지 않습니다(데이터 설명 설정에서 작성자가 허용하는 경우 제외).

모든 사용자는 현재 분석에 포함되거나 제외된 필드에 대한 정보를 볼 수 있습니다. 편집 권한이 있는 Creator 및 Explorer는 데이터 설명에서 통계 분석에 사용하는 필드를 편집할 수 있습니다.

## 데이터 설명에서 분석된 필드 보기

마크 값에 영향을 주는 측정값에 대한 설명을 확장하면 분석에서 고려되는 필드 수를 나타내는 링크가 데이터 가이드 패널 아래쪽에 표시됩니다.

![23개 필드 중 더 높은 합계 값과 관련된 14개 필드를 볼 수 있는 링크가 있는 데이터 설명의 세부 정보입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/explaindata_fieldslink.png)

현재 통계 분석에 포함되거나 현재 통계 분석에서 제외된 필드 목록을 보려면 링크를 클릭하십시오.

데이터 원본에 1000개 이상의 시각화되지 않은 차원 또는 측정값이 포함된 경우 데이터 설명에서 더 많은 필드를 고려할지 묻는 알림이 표시될 수 있습니다. 전체 설명을 클릭하여 더 많은 필드를 포함하는 분석을 실행합니다. 분석을 완료하는 데 시간이 더 오래 걸릴 수 있습니다.

#### 데이터 설명에서 통계 분석에 사용하는 필드 보기

1. [대시보드, 시트 또는 마크에서 데이터 설명을 실행합니다](https://help.tableau.com/current/public/desktop/ko-kr/explain_data_basics.htm#RunExD).
2. 데이터 가이드 패널의 **기여한 값** 아래에서 측정값 이름을 클릭합니다.  
      
    ![분석된 마크에 대한 데이터 설명 세부 정보이며, 예상보다 높은 8,800의 주행 거리 합계 값을 설명하는 텍스트가 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/explaindata_viewfields1.png)
3. 패널 맨 아래에서 _<필드 수>_ 링크를 클릭합니다.  
      
    ![분석된 마크에 대한 데이터 설명 세부 정보이며, '14/23개 필드'라는 텍스트가 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/explaindata_viewfields2.png)

## 통계 분석에 사용되는 필드 변경

편집 권한이 있는 Creator 및 Explorer는 데이터 설명 설정 대화 상자의 필드 탭에서 통계 분석에서 포함하거나 제외할 필드를 선택할 수 있습니다.

![필드 및 데이터 유형을 포함한 데이터 설정에 대한 정보를 제공하는 데이터 설명의 설정 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/explaindata_settings.png)

데이터 원본에 많은 수의 고유 값(최대 500개)이 있는 차원이 포함된 경우 이러한 필드는 분석에서 고려되지 않습니다.

#### 데이터 설명에서 통계 분석에 사용하는 필드 편집

분석된 필드에 대한 설정은 데이터 원본 수준에 적용됩니다.

1. 뷰를 편집할 때 마크에서 데이터 설명을 실행합니다.
2. 데이터 가이드 패널에서 패널 아래쪽에 있는 설정 아이콘을 클릭합니다. 또는 분석된 필드 뷰에서 편집 단추를 클릭합니다([분석된 필드를 여는 방법](#ViewAnalyzed)).  
      
    ![분석된 필드 패널의 편집 단추입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/explaindata_editfields.png)
3. 데이터 설명 설정 대화 상자에서 필드 탭을 클릭합니다.
4. 필드명 옆에 있는 드롭다운 화살표를 클릭하고 자동 또는 포함하지 않음을 선택한 다음 확인을 클릭합니다.  
      
    분석에 포함되려면 필드의 고유 값이 500개 미만이어야 합니다.  
      
    ![측정값이 선택되어 있고 드롭다운 메뉴가 확장되어 필드를 포함하거나 제외하는 옵션이 표시된 데이터 설명의 설정 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/explaindata_excludefield.png)

## 기본적으로 제외되는 필드

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 45%;"><col style="width: 55%;"></colgroup><thead><tr><th>기본적으로 제외되는 필드</th><th>제외 이유</th></tr></thead><tbody><tr><td><p>데이터 원본에 1,000개 이상의 측정값이 있는 경우 모든 시각화되지 않은 측정값입니다.</p><p>데이터 원본에 1,000개 이상의 차원이 있는 경우 모든 시각화되지 않은 차원입니다.</p></td><td><p>1000개 이상의 시각화되지 않은 측정값 또는 차원이 포함된 경우 설명 계산에 더 오랜 시간이 걸릴 수 있으며 일부 경우 몇 분이 걸릴 수 있습니다. 이러한 필드는 초기 분석에서 기본적으로 제외되지만 추가 분석을 위해 이러한 필드를 포함하도록 선택할 수 있습니다.</p><p>이 상황에서 데이터 설명이 더 많은 필드를 고려할 것인지 묻는 알림이 나타날 수 있습니다. 알림 링크를 클릭하여 더 많은 정보를 얻습니다. <span class="uicontrol">전체 설명</span>을 클릭하여 더 많은 필드를 포함하는 분석을 실행합니다.</p></td></tr><tr><td>기하 도형, 위도 또는 경로를 사용하는 필드</td><td>기하 도형, 위도 또는 경도 자체는 설명일 수 없습니다. 경도 또는 위도에 설명으로 설명선을 표시하는 설명은 불필요한 상관 관계 때문이며 개연성 있는 설명이기 때문이 아닐 가능성이 높습니다.</td></tr><tr><td>높은 카디널리티를 갖는 차원(멤버가 500개를 넘는 차원)</td><td><p>높은 카니널리티 차원은 계산에 더 긴 시간이 걸립니다. 고유 값이 500개를 초과하는 차원은 분석에 고려되지 않습니다.</p></td></tr><tr><td>그룹, 구간차원 또는 집합</td><td>현재 지원되지 않습니다.</td></tr><tr><td>테이블 계산</td><td>테이블 계산이 뷰와 세부 수준이 다른 경우 테이블 계산을 분석할 수 없습니다.</td></tr><tr><td>평균을 구할 수 없는 시각화되지 않은 측정값</td><td>평균을 구할 수 없는 시각화되지 않은 측정값에는 계산 식이 집계를 포함하는 계산된 필드인 측정값이 포함됩니다(시트에 추가된 경우 AGG() 필드로 표시됨).</td></tr><tr><td>불연속형 측정값 및 연속형 차원</td><td>현재 지원되지 않습니다.</td></tr><tr><td>숨겨진 필드</td><td>사용할 수 없습니다.</td></tr><tr><td>오류가 있는 계산된 필드</td><td>분석할 값이 표시되지 않습니다.</td></tr></tbody></table>