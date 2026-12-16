import { useNavigate } from "react-router-dom";
import Form from "./Form";
import { onboardingSteps } from "./OnboardingSteps";
import { usePlan } from "../context/PlanContext";

function Onboarding () {
    const navigate = useNavigate()
    const { savePlan } = usePlan()

    function handleSubmit(values) {
        savePlan(values)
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