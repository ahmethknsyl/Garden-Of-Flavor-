// apiye istek atacak fonksiyon

const getMenu = async () => {
    try { 
        // apiye istek at 
        const response = await fetch ("../db.json");
    
        //apiden gelen veriyi jsondan js nesnesine çevir
        const data = await response.json();
    
        // gelen veri içerisindeki menüyü return et 
    
        return data.menu;
        
    } catch (error) {

        // hata durumunda kullanıcıya durumu bildir
        console.log(`apı hatası : ${error}`);

        // eğer hata durumu varsa geriye boş bir dizi döndür 

        return[];
        
    }

   
};

export default getMenu