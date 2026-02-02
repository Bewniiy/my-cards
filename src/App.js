import ProfileCard from "./ProfileCard";
import Alexa from "./image/alexa.png";
import Cortana from "./image/cortana.png";
import Siri from "./image/siri.png";
import "bulma/css/bulma.css";
function App() {
  return (
    <div>
      <section className="hero is-primary">
        <div className="hero-body">
          <p className="title">Personal Data Assistant</p>
        </div>
      </section>
      <div className="container">
        <section className="section">
          <div className="columns">
            <div className="column is-4">
              <ProfileCard
                title={"Alexa"}
                image={Alexa}
                handle={"@alexa99"}
                description={
                  "Alexa was created by Amazon and helps you by things."
                }
              />
            </div>
            <div className="column is-4">
              <ProfileCard
                title={"Cortana"}
                image={Cortana}
                handle={"@cortana12"}
                description={
                  "Cortana was made by Microsoft. Who knows what it does?"
                }
              />
            </div>
            <div className="column is-4">
              <ProfileCard
                title={"Siri"}
                image={Siri}
                handle={"@siri44"}
                description={"Siri was made by Apple and is being phased out."}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
