import { useNavigate } from "react-router-dom";
import Form from "./Form";
import { onboardingSteps } from "./OnboardingSteps";

function Onboarding () {
    const navigate = useNavigate()

    function handleSubmit(values) {
        console.log(values)
    }

    return (
        <div className="container">
            <Form
            steps={onboardingSteps}
            onSubmit={handleSubmit}
            onFinish={() => navigate('/')}
            />
        </div>
    )
}

export default Onboarding