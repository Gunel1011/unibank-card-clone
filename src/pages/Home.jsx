import Button from "../components/Button";
import Card from "../components/Card";

const Home = () => {
  return (
    <>
      <main>
        <section className="sectionCard">
          <div className="container">
            <div className="row">
              <h2 className="title">Kartlar</h2>
              <div className="card">
                <div className="img">
                  <img src="/card-yellow.webp" alt="kart" />
                </div>
                <div className="card-content">
                  {/* top  */}
                  <div className="card-top">
                    {/* button and title  */}
                    <div className="card-title-btn">
                      <h2 className="card-title">UCard</h2>
                      <Button text="Ətraflı" />
                    </div>
                    <p className="text">
                      UCard - kredit və multivalyutalı debet kartını özündə
                      birləşdirən tək kartdır.
                    </p>
                  </div>
                  {/* bottom  */}
                  <div className="card-bottom">
                    <p className="bottom-text"> Multivalyutalı tək kart</p>
                    <p className="bottom-text">Multivalyutalı tək kart</p>
                    <p className="bottom-text">Multivalyutalı tək kart</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="card-two">
          <div className="container">
            <div className="row">
              <h2 className="title">Premial kartlar</h2>
              <div className="cards-two">
                <div className="card-top-two">
                  <Card
                    image="/card-world-elite.jpg"
                    title="Mastercard World Elite"
                    textcard="Dünyanın istənilən yerində eksklüziv imkanlar və yüksək xidmət səni gözləyir! Arzularını bu karta həvalə et!"
                  />
                  <Card
                    image="/card-black-edition.jpg"
                    title="Mastercard Black Edition"
                    textcard="Bu kartı əldə etməklə geniş səyahət, sığorta və xidmət imkanlarına malik olursan. Sənin yüksək statusunu Mastercard-ın ən nüfuzlu kartlarından biri vurğulayır!"
                  />
                  <Card
                    image="/card-platnum.jpg"
                    title="Visa Platinum"
                    textcard="Bu kartla hər zaman və hər yerdə yüksək statusunu vurğula! Böyük imkanlar vəd edən kartı həyatının əvəzolunmaz bir hissəsinə çevir."
                  />
                  <Card
                    image="/card-infiniti.jpg"
                    title="Visa Infinite"
                    textcard="Bu kartın sahibi olaraq, hər yerdə ən yaxşı xidmət və eksklüziv imkanlar səni gözləyir. Visa növündə olan bu kartdan olduqca fərqli faydalan."
                  />
                  <Card
                    image="/card-unimiles.jpg"
                    title="Unimiles"
                    textcard="Uçuşa hazır ol! Unimiles kartı ilə nağdsız ödənişlər et, millər topla və milləri istənilən hava yollarının aviabiletinə dəyiş."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="card-two">
          <div className="container">
            <div className="row">
              <h2 className="title">Digər kartlar</h2>
              <div className="cards-two">
                <div className="card-top-two">
                  <Card
                    image="/card-100.webp"
                    title="UCard Gift"
                    textcard="UCard Gift-ən çox arzulanan hədiyyə! UCard Gift kartını hədiyyə et!"
                  />
                  <Card
                    image="/card-digital.jpg"
                    title="Digital card"
                    textcard="Artıq kart sifarişi üçün banka gəlməyə ehtiyac yoxdur. Bu kart ilə hesab açmadan UBank-da, müxtəlif İnternet saytlarda bütün ödənişlərini rahatlıqla edə bilərsən."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
