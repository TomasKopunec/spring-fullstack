import { Routes, Route } from "react-router-dom";
import Center from "./components/Center";
import ErrorComponent from "./components/ErrorComponent";
import NavBar, { RoutePath } from "./components/NavBar";
import TodosList from "./components/TodosList";
import Login from "./components/Login";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import AuthComponent from "./components/AuthComponent";

interface TouristAttraction {
    id: string;
    version: Version;
    title: string;
    description: string;
    price: number;
    categories: string[];
    additionalInformation?: AdditionalInformation;
    location: Location;
    contactDetails: ContactDetails;
    openingTimes: OpeningTime[];
    popularTimes: PopularTimes;
    admissionFees: AdmissionFee[];
    reviews: ReviewSummary;
    ageSuitability?: AgeSuitability;
    localTips: string[];
    temporaryClosed: boolean;
    permanentlyClosed: boolean;
}

interface AdditionalInformation {
    serviceOptions: string[];
    highlights: string[];
    accessibility: string[];
    offerings: string[];
    diningOptions: string[];
    amenities: string[];
    atmosphere: string[];
    crowd: string[];
    specialOffers: SpecialEvent[];
    paymentOptions: string[];
}

interface SpecialEvent {
    title: string;
    description: string;
    date: string;
    openingTimes: OpeningTime[];
    location: string;
}

interface Location {
    title: string;
    street: string;
    city: string;
    postcode: string;
    country: string;
    state?: string;
    coordinates: {
        longitude: number;
        latitude: number;
    }
}

interface AgeSuitability {
    minimumAge: number;
    maximumAge: number;
}

interface OpeningTime {
    day: string;
    open: string;
    close: string;
}

interface PopularTimes {
    Mon: PopularTimeDetails[];
    Tue: PopularTimeDetails[];
    Wed: PopularTimeDetails[];
    Thu: PopularTimeDetails[];
    Fri: PopularTimeDetails[];
    Sat: PopularTimeDetails[];
    Sun: PopularTimeDetails[];
}

interface PopularTimeDetails {
    hour: number;
    percentage: number;
}

interface ReviewSummary {
    averageRating: number;
    numberOfReviews: number;
    distribution: {
        one: number;
        two: number;
        three: number;
        four: number;
        five: number;
    }
    mostRelevent: Review[];
}

interface Review {
    id: string;
    author: string;
    text: string;
    likesCount: number;
    publishedAt: string;
    publishedAtDate: string;
    reviewUrl: string;
    reviewerProfileUrl: string;
    reviewerProfilePhotoUrl: string;
    rating: number;
    reviewImageUrls: string[];
}   

interface AdmissionFee {
    category: string;
    price: number;
    currency: string;
    description: string;
}

interface ContactDetails {
    phone?: string;
    email?: string;
    website?: string;
    socialMedia: {
        facebook?: string;
        instagram?: string;
        twitter?: string;
    }
    googleMapsUrl?: string;
    appleMapsUrl?: string;
}

interface Version {
    timestamp: string;
    source: string;
    sourceUrl: string;
    version: string;
}

export default function Application() {
    const { isAuthenticated } = useContext(AuthContext);


    function getAuthenticatedRoute(path: RoutePath, element: JSX.Element) {
        if([RoutePath.LOGIN, RoutePath.HOME].includes(path)) {
            return <Route path={path} element={element} />
        }

        return <Route path={path} element={isAuthenticated ? element : <AuthComponent />} />
    }

    function getRoutes() {
        return (
            <Routes>
                {getAuthenticatedRoute(RoutePath.HOME, <Login />)}
                {getAuthenticatedRoute(RoutePath.LOGIN, <Login />)}
                {getAuthenticatedRoute(RoutePath.WELCOME, <Center><h1>Welcome {
                    localStorage.getItem('username')}</h1></Center>)}
                
                {getAuthenticatedRoute(RoutePath.TODOS, <TodosList />)}
                {getAuthenticatedRoute(RoutePath.ADD_TODO, <Center>ADD TODO</Center>)}

                <Route path="*" element={<ErrorComponent />} />
            </Routes>
        );
    }

    return (
        <>
            <NavBar />
            {getRoutes()}
        </>
    );
}