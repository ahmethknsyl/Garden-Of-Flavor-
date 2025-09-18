import getMenu from "./api.js";
import { renderDetailPage, renderLoader, renderMenuCard, renderNotFound, uiElements } from "./ui.js";

document.addEventListener("DOMContentLoaded", async () => {

  //loaderi aktif et 

  renderLoader();
  // api isteği at
  // hangi sayfada olduğumuza karar ver . eğer ana sayfadaysak buna göre işlmeler detay sayfasındaysak buna göre işlemler yapacağız

  const menuData = await getMenu();

  if (window.location.pathname.includes("/index.html")) {
    renderMenuCard(menuData);

    // uilements.categoryButtpns bir nodeList olduğundan buna addeventlistener ekleyemeyiz . bunun için nodelist içerisindeki her bir elemana teker teker erişipaddeventlistener ekleyeceğiz.

    uiElements.categoryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        // butona tıklayınca buton idsine eriş

        const selectedCategory = button.id;

        //menudata içerisindeki selectedcategory sahip elemanlara eriş

        const filtredMenu = menuData.filter(
          (item) => item.category == selectedCategory
        );

        //filtrelenen ürünlere göre menuListesini renderla. eğer selectedcategory all a eşitse tüm ürünleri renderla ama selectedcategory all değeri haricinde bir değere eşitse o kategorideki ürünleri renderla

        if (selectedCategory == "all") {
          renderMenuCard(menuData);
        } else {
          renderMenuCard(filtredMenu);
        }

       
      });
    });
  } else {

    //urldeki parametreye eriş 

    //! urlsearchparams javascrip içserisinde yer alan bir classtır urle geçilen parametreleri kolay b,r şekilde yönetmemizi sağlar 

    const params = new URLSearchParams(window.location.search);


    //ürünün idsini bir değişkene aktar 

    const itemId = +params.get("id");

    //menu data içerisinde itemide sahip elemanı bul 
    const product =  menuData.find((item) => item.id == itemId  );

    //eğer product yoksa not-found sayfası renderla

    if (!product) {
      renderNotFound();
    } else {
      //bulunan producta göre arayüzü renderla
    }

    //Bulunan producta göre arayüzü renderla 

    renderDetailPage(product);

  }
});
 



